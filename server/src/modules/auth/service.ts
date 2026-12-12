import argon2 from 'argon2';
import type { PrismaClient, User } from '../../generated/prisma/client.js';
import type { AuthResponse, ApiUser } from '../../../../shared/types/api.js';
import type { Env } from '../../config/env.js';
import { createOpaqueToken, createTokenFamily, hashToken, signAccessToken } from '../../lib/tokens.js';

const HASH_OPTIONS = { type: argon2.argon2id, memoryCost: 19456, timeCost: 2, parallelism: 1 } as const;

export interface IssuedSession { response: AuthResponse; refreshToken: string }

export class AuthService {
  constructor(private readonly db: PrismaClient, private readonly env: Env) {}

  async register(name: string, email: string, password: string): Promise<IssuedSession> {
    const passwordHash = await argon2.hash(password, HASH_OPTIONS);
    const user = await this.db.user.create({ data: { name, email, passwordHash } });
    return this.issueSession(user);
  }

  async login(email: string, password: string): Promise<IssuedSession | null> {
    const user = await this.db.user.findUnique({ where: { email } });
    if (!user) {
      await argon2.hash(password, HASH_OPTIONS);
      return null;
    }
    if (!(await argon2.verify(user.passwordHash, password))) return null;
    return this.issueSession(user);
  }

  async refresh(token: string): Promise<IssuedSession | 'reuse' | null> {
    const stored = await this.db.refreshToken.findUnique({ where: { tokenHash: hashToken(token) }, include: { user: true } });
    if (!stored) return null;
    if (stored.usedAt || stored.revokedAt || stored.expiresAt <= new Date()) {
      await this.db.refreshToken.updateMany({ where: { familyId: stored.familyId, revokedAt: null }, data: { revokedAt: new Date() } });
      return 'reuse';
    }
    const next = createOpaqueToken();
    const familyId = stored.familyId;
    const updated = await this.db.refreshToken.updateMany({
      where: { id: stored.id, usedAt: null, revokedAt: null }, data: { usedAt: new Date() },
    });
    if (updated.count !== 1) return 'reuse';
    await this.db.refreshToken.create({ data: this.refreshData(stored.userId, next.hash, familyId) });
    return this.issueSession(stored.user, next.token, familyId, false);
  }

  async logout(token?: string): Promise<void> {
    if (!token) return;
    await this.db.refreshToken.updateMany({ where: { tokenHash: hashToken(token), revokedAt: null }, data: { revokedAt: new Date() } });
  }

  async requestReset(email: string): Promise<string | undefined> {
    const user = await this.db.user.findUnique({ where: { email } });
    if (!user) return undefined;
    const token = createOpaqueToken();
    await this.db.$transaction([
      this.db.passwordResetToken.updateMany({ where: { userId: user.id, usedAt: null }, data: { usedAt: new Date() } }),
      this.db.passwordResetToken.create({ data: { userId: user.id, tokenHash: token.hash, expiresAt: new Date(Date.now() + 15 * 60_000) } }),
    ]);
    return token.token;
  }

  async resetPassword(token: string, password: string): Promise<boolean> {
    const stored = await this.db.passwordResetToken.findUnique({ where: { tokenHash: hashToken(token) } });
    if (!stored || stored.usedAt || stored.expiresAt <= new Date()) return false;
    const passwordHash = await argon2.hash(password, HASH_OPTIONS);
    const result = await this.db.$transaction(async (tx) => {
      const claimed = await tx.passwordResetToken.updateMany({ where: { id: stored.id, usedAt: null }, data: { usedAt: new Date() } });
      if (claimed.count !== 1) return false;
      await tx.user.update({ where: { id: stored.userId }, data: { passwordHash } });
      await tx.refreshToken.updateMany({ where: { userId: stored.userId, revokedAt: null }, data: { revokedAt: new Date() } });
      return true;
    });
    return result;
  }

  private async issueSession(user: User, existingToken?: string, familyId = createTokenFamily(), persist = true): Promise<IssuedSession> {
    const refresh = existingToken ? { token: existingToken, hash: hashToken(existingToken) } : createOpaqueToken();
    if (persist) await this.db.refreshToken.create({ data: this.refreshData(user.id, refresh.hash, familyId) });
    const accessToken = await signAccessToken(user.id, user.role, this.env.JWT_SECRET, this.env.ACCESS_TOKEN_TTL_SECONDS);
    return { response: { user: this.publicUser(user), accessToken }, refreshToken: refresh.token };
  }

  private refreshData(userId: string, tokenHash: string, familyId: string) {
    return { userId, tokenHash, familyId, expiresAt: new Date(Date.now() + this.env.REFRESH_TOKEN_TTL_DAYS * 86_400_000) };
  }

  private publicUser(user: User): ApiUser {
    return { id: user.id, name: user.name, email: user.email, role: user.role };
  }
}
