import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { SignJWT, jwtVerify } from 'jose';
import type { UserRole } from '../../../shared/types/api.js';

export interface AccessClaims { sub: string; role: UserRole }

export function createOpaqueToken(): { token: string; hash: string } {
  const token = randomBytes(32).toString('base64url');
  return { token, hash: hashToken(token) };
}

export function hashToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}

export function createTokenFamily(): string {
  return randomUUID();
}

export function signAccessToken(userId: string, role: UserRole, secret: string, ttl: number): Promise<string> {
  return new SignJWT({ role }).setProtectedHeader({ alg: 'HS256' }).setSubject(userId).setIssuedAt()
    .setExpirationTime(`${ttl}s`).sign(new TextEncoder().encode(secret));
}

export async function verifyAccessToken(token: string, secret: string): Promise<AccessClaims> {
  const { payload } = await jwtVerify(token, new TextEncoder().encode(secret), { algorithms: ['HS256'] });
  if (!payload.sub || (payload.role !== 'USER' && payload.role !== 'ADMIN')) throw new Error('Invalid access token');
  return { sub: payload.sub, role: payload.role };
}
