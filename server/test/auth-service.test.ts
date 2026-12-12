import assert from 'node:assert/strict';
import test from 'node:test';
import { AuthService } from '../src/modules/auth/service.js';
import { createOpaqueToken } from '../src/lib/tokens.js';
import { env, mockDb } from './helpers.js';

const user = { id: crypto.randomUUID(), email: 'user@example.com', name: 'User', passwordHash: '', role: 'USER', createdAt: new Date(), updatedAt: new Date() };

test('used refresh token revokes its token family', async () => {
  const token = createOpaqueToken();
  let revoked = false;
  const db = mockDb({ refreshToken: {
    findUnique: async () => ({ userId: user.id, familyId: crypto.randomUUID(), tokenHash: token.hash, expiresAt: new Date(Date.now() + 10000), usedAt: new Date(), user }),
    updateMany: async () => { revoked = true; return { count: 1 }; },
  } });
  assert.equal(await new AuthService(db, env).refresh(token.token), 'reuse');
  assert.equal(revoked, true);
});

test('password reset is single-use and revokes all sessions', async () => {
  const token = createOpaqueToken();
  let used = false;
  let revoked = false;
  const reset = { id: crypto.randomUUID(), userId: user.id, usedAt: null, expiresAt: new Date(Date.now() + 10000) };
  const tx = {
    passwordResetToken: { updateMany: async () => { if (used) return { count: 0 }; used = true; return { count: 1 }; } },
    user: { update: async () => user },
    refreshToken: { updateMany: async () => { revoked = true; } },
  };
  const db = mockDb({
    passwordResetToken: { findUnique: async () => ({ ...reset, usedAt: used ? new Date() : null }) },
    $transaction: async (callback: (transaction: typeof tx) => Promise<boolean>) => callback(tx),
  });
  const service = new AuthService(db, env);
  assert.equal(await service.resetPassword(token.token, 'new-long-password'), true);
  assert.equal(revoked, true);
  assert.equal(await service.resetPassword(token.token, 'new-long-password'), false);
});
