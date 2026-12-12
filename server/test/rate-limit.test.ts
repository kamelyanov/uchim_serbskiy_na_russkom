import assert from 'node:assert/strict';
import test from 'node:test';
import { buildApp } from '../src/app.js';
import { env, mockDb } from './helpers.js';

test('login endpoint blocks brute-force attempts', async (t) => {
  const db = mockDb({ user: { findUnique: async () => null } });
  const app = await buildApp({ env, db, logger: false });
  t.after(() => app.close());
  let status = 0;
  for (let attempt = 0; attempt < 11; attempt += 1) {
    const response = await app.inject({ method: 'POST', url: '/api/auth/login', payload: { email: 'user@example.com', password: 'wrong-password-123' } });
    status = response.statusCode;
  }
  assert.equal(status, 429);
});
