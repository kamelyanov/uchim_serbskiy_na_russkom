import assert from 'node:assert/strict';
import test from 'node:test';
import { createOpaqueToken, hashToken, signAccessToken, verifyAccessToken } from '../src/lib/tokens.js';

test('opaque tokens are random and only hashes are stable', () => {
  const first = createOpaqueToken();
  const second = createOpaqueToken();
  assert.notEqual(first.token, second.token);
  assert.equal(first.token.length >= 43, true);
  assert.equal(hashToken(first.token), first.hash);
  assert.equal(first.hash.length, 64);
  assert.equal(first.hash.includes(first.token), false);
});

test('JWT accepts valid claims and rejects altered tokens', async () => {
  const token = await signAccessToken('user-id', 'ADMIN', 'a-secure-test-secret-over-32-chars', 60);
  assert.deepEqual(await verifyAccessToken(token, 'a-secure-test-secret-over-32-chars'), { sub: 'user-id', role: 'ADMIN' });
  await assert.rejects(verifyAccessToken(`${token}x`, 'a-secure-test-secret-over-32-chars'));
});
