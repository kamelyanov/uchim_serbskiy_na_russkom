import Fastify, { type FastifyError, type FastifyInstance } from 'fastify';
import cookie from '@fastify/cookie';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import type { PrismaClient } from './generated/prisma/client.js';
import type { Env } from './config/env.js';
import { authRoutes } from './modules/auth/routes.js';
import { progressRoutes } from './modules/progress/routes.js';
import { settingsRoutes } from './modules/settings/routes.js';
import { billingRoutes } from './modules/billing/routes.js';
import { adminRoutes } from './modules/admin/routes.js';
import { auditSecurity } from './lib/security-log.js';

export interface AppOptions { env: Env; db: PrismaClient; logger?: boolean }

export async function buildApp({ env, db, logger = true }: AppOptions): Promise<FastifyInstance> {
  const app = Fastify({ logger: logger ? { level: env.NODE_ENV === 'production' ? 'info' : 'warn', redact: ['req.headers.authorization', 'req.headers.cookie'] } : false, bodyLimit: 64 * 1024, disableRequestLogging: true });
  app.decorate('env', env);
  app.decorate('db', db);
  app.removeContentTypeParser('application/json');
  app.addContentTypeParser('application/json', { parseAs: 'buffer', bodyLimit: 64 * 1024 }, (request, body, done) => {
    if (request.url.endsWith('/api/billing/webhook')) return done(null, body);
    try { done(null, body.length ? JSON.parse(body.toString('utf8')) : {}); } catch { done(new Error('Invalid JSON'), undefined); }
  });
  await app.register(helmet, { contentSecurityPolicy: { directives: { defaultSrc: ["'none'"], frameAncestors: ["'none'"] } }, hsts: env.NODE_ENV === 'production' ? undefined : false });
  await app.register(cors, { credentials: true, origin: (origin, callback) => callback(null, !origin || env.CORS_ORIGINS.includes(origin)) });
  await app.register(cookie);
  await app.register(rateLimit, { global: true, max: 300, timeWindow: '1 minute', onExceeded: (request) => auditSecurity(request.log, request, 'RATE_LIMITED') });
  app.setErrorHandler((error: FastifyError, request, reply) => {
    request.log.error({ err: error, requestId: request.id }, 'Request failed');
    if (reply.sent) return;
    const statusCode = error.statusCode && error.statusCode < 500 ? error.statusCode : 500;
    void reply.code(statusCode).send({ error: statusCode === 500 ? 'Внутренняя ошибка сервера.' : error.message });
  });
  app.get('/api/health', async () => ({ status: 'ok' }));
  await app.register(authRoutes, { prefix: '/api/auth' });
  await app.register(progressRoutes, { prefix: '/api/progress' });
  await app.register(settingsRoutes, { prefix: '/api/settings' });
  await app.register(billingRoutes, { prefix: '/api/billing' });
  await app.register(adminRoutes, { prefix: '/api/admin' });
  app.addHook('onClose', async () => { await db.$disconnect(); });
  return app;
}
