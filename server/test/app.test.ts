import assert from 'node:assert/strict';
import test from 'node:test';
import { buildApp } from '../src/app.js';
import { signAccessToken } from '../src/lib/tokens.js';
import { env, mockDb } from './helpers.js';

const user = { id: crypto.randomUUID(), email: 'user@example.com', name: 'Test User', passwordHash: '', role: 'USER' };

test('registration hashes passwords, sets strict refresh cookie and protects RBAC', async (t) => {
  let storedPassword = '';
  const db = mockDb({
    user: { create: async ({ data }: { data: { passwordHash: string } }) => { storedPassword = data.passwordHash; return user; } },
    refreshToken: { create: async () => ({}) },
  });
  const app = await buildApp({ env, db, logger: false });
  t.after(() => app.close());
  const response = await app.inject({ method: 'POST', url: '/api/auth/register', payload: { name: 'Test User', email: 'User@example.com', password: 'long-password-123' } });
  assert.equal(response.statusCode, 200);
  assert.notEqual(storedPassword, 'long-password-123');
  assert.match(storedPassword, /^\$argon2id\$/);
  const cookie = response.cookies[0];
  assert.equal(cookie?.httpOnly, true);
  assert.equal(cookie?.sameSite, 'Strict');
  const accessToken = response.json().accessToken as string;
  const denied = await app.inject({ method: 'GET', url: '/api/admin/stats', headers: { authorization: `Bearer ${accessToken}` } });
  assert.equal(denied.statusCode, 403);
  const anonymous = await app.inject({ method: 'GET', url: '/api/progress' });
  assert.equal(anonymous.statusCode, 401);
});

test('strict schemas reject unknown fields and malformed payloads', async (t) => {
  const app = await buildApp({ env, db: mockDb(), logger: false });
  t.after(() => app.close());
  const response = await app.inject({ method: 'POST', url: '/api/auth/register', payload: { name: 'Test User', email: 'user@example.com', password: 'long-password-123', role: 'ADMIN' } });
  assert.equal(response.statusCode, 400);
  assert.equal(response.body.includes('long-password-123'), false);
});

test('private routes accept signed bearer tokens and settings reject invalid goals', async (t) => {
  const db = mockDb({ userSettings: { upsert: async () => ({}) } });
  const app = await buildApp({ env, db, logger: false });
  t.after(() => app.close());
  const token = await signAccessToken(user.id, 'USER', env.JWT_SECRET, 60);
  const response = await app.inject({ method: 'PATCH', url: '/api/settings', headers: { authorization: `Bearer ${token}` }, payload: { dailyGoal: 100 } });
  assert.equal(response.statusCode, 400);
  const valid = await app.inject({ method: 'PATCH', url: '/api/settings', headers: { authorization: `Bearer ${token}` }, payload: { dailyGoal: 20 } });
  assert.equal(valid.statusCode, 200);
});

test('checkout rejects client-supplied amounts and unknown server prices', async (t) => {
  const billingEnv = { ...env, STRIPE_SECRET_KEY: 'sk_test_placeholder', STRIPE_SUCCESS_URL: 'https://app.example.com/success', STRIPE_CANCEL_URL: 'https://app.example.com/cancel' };
  const db = mockDb({ price: { findUnique: async () => null } });
  const app = await buildApp({ env: billingEnv, db, logger: false });
  t.after(() => app.close());
  const token = await signAccessToken(user.id, 'USER', env.JWT_SECRET, 60);
  const invalid = await app.inject({ method: 'POST', url: '/api/billing/checkout', headers: { authorization: `Bearer ${token}` }, payload: { priceId: 'premium', amountCents: 1 } });
  assert.equal(invalid.statusCode, 400);
  const missing = await app.inject({ method: 'POST', url: '/api/billing/checkout', headers: { authorization: `Bearer ${token}` }, payload: { priceId: 'unknown' } });
  assert.equal(missing.statusCode, 404);
});

test('forgot-password has a generic response without account enumeration', async (t) => {
  const db = mockDb({ user: { findUnique: async () => null } });
  const app = await buildApp({ env, db, logger: false });
  t.after(() => app.close());
  const response = await app.inject({ method: 'POST', url: '/api/auth/forgot-password', payload: { email: 'missing@example.com' } });
  assert.equal(response.statusCode, 200);
  assert.equal('token' in response.json(), false);
});
