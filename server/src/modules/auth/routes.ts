import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import { z } from 'zod';
import { AuthService, type IssuedSession } from './service.js';
import { parseOrReject } from '../../lib/validation.js';
import { requireAuth } from '../../middleware/auth.js';
import { auditSecurity } from '../../lib/security-log.js';
import { sendPasswordReset } from '../../lib/mailer.js';

const email = z.string().trim().toLowerCase().email().max(254);
const password = z.string().min(12).max(128);
const registerSchema = z.object({ name: z.string().trim().min(2).max(80), email, password }).strict();
const loginSchema = z.object({ email, password }).strict();
const resetRequestSchema = z.object({ email }).strict();
const resetSchema = z.object({ token: z.string().min(32).max(256), password }).strict();
const COOKIE = 'ucimo_refresh';

function sendSession(reply: FastifyReply, request: FastifyRequest, session: IssuedSession) {
  const env = request.server.env;
  reply.setCookie(COOKIE, session.refreshToken, {
    path: '/api/auth', httpOnly: true, secure: env.NODE_ENV === 'production', sameSite: 'strict',
    domain: env.COOKIE_DOMAIN || undefined, maxAge: env.REFRESH_TOKEN_TTL_DAYS * 86_400,
  });
  return reply.send(session.response);
}

function clearSession(reply: FastifyReply, request: FastifyRequest) {
  reply.clearCookie(COOKIE, { path: '/api/auth', domain: request.server.env.COOKIE_DOMAIN || undefined });
}

export async function authRoutes(app: FastifyInstance): Promise<void> {
  const service = new AuthService(app.db, app.env);
  const authRate = { config: { rateLimit: { max: 10, timeWindow: '1 minute' } } };

  app.post('/register', authRate, async (request, reply) => {
    const body = parseOrReject(registerSchema, request.body, reply);
    if (!body) return;
    try {
      return sendSession(reply, request, await service.register(body.name, body.email, body.password));
    } catch (error) {
      if (typeof error === 'object' && error && 'code' in error && error.code === 'P2002') {
        return reply.code(409).send({ error: 'Аккаунт с таким email уже существует.' });
      }
      throw error;
    }
  });

  app.post('/login', authRate, async (request, reply) => {
    const body = parseOrReject(loginSchema, request.body, reply);
    if (!body) return;
    const session = await service.login(body.email, body.password);
    if (!session) {
      auditSecurity(request.log, request, 'LOGIN_FAILED');
      return reply.code(401).send({ error: 'Неверный email или пароль.' });
    }
    return sendSession(reply, request, session);
  });

  app.post('/refresh', authRate, async (request, reply) => {
    const token = request.cookies[COOKIE];
    if (!token) return reply.code(401).send({ error: 'Сессия истекла.' });
    const session = await service.refresh(token);
    if (session === 'reuse') {
      auditSecurity(request.log, request, 'REFRESH_REUSED');
      clearSession(reply, request);
      return reply.code(401).send({ error: 'Сессия отозвана.' });
    }
    if (!session) return reply.code(401).send({ error: 'Сессия истекла.' });
    return sendSession(reply, request, session);
  });

  app.post('/logout', async (request, reply) => {
    await service.logout(request.cookies[COOKIE]);
    clearSession(reply, request);
    return reply.code(204).send();
  });

  app.post('/forgot-password', authRate, async (request, reply) => {
    const body = parseOrReject(resetRequestSchema, request.body, reply);
    if (!body) return;
    const token = await service.requestReset(body.email);
    if (token && app.env.SMTP_URL) {
      try { await sendPasswordReset(app.env, body.email, token); }
      catch { request.log.error({ requestId: request.id }, 'Password reset mail delivery failed'); }
    }
    return { message: 'Если аккаунт существует, инструкция по восстановлению отправлена.' };
  });

  app.post('/reset-password', authRate, async (request, reply) => {
    const body = parseOrReject(resetSchema, request.body, reply);
    if (!body) return;
    if (!(await service.resetPassword(body.token, body.password))) {
      return reply.code(400).send({ error: 'Ссылка для восстановления недействительна или истекла.' });
    }
    clearSession(reply, request);
    return { message: 'Пароль обновлён. Войдите с новым паролем.' };
  });

  app.get('/me', { preHandler: requireAuth(app.env) }, async (request) => {
    const user = await app.db.user.findUniqueOrThrow({ where: { id: request.auth!.userId } });
    return { id: user.id, name: user.name, email: user.email, role: user.role };
  });
}
