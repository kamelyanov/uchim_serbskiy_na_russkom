import type { FastifyReply, FastifyRequest } from 'fastify';
import { verifyAccessToken } from '../lib/tokens.js';
import { auditSecurity } from '../lib/security-log.js';
import type { Env } from '../config/env.js';
import type { UserRole } from '../../../shared/types/api.js';

declare module 'fastify' {
  interface FastifyRequest { auth?: { userId: string; role: UserRole } }
}

export function requireAuth(env: Env) {
  return async (request: FastifyRequest, reply: FastifyReply): Promise<void> => {
    const [scheme, token] = request.headers.authorization?.split(' ') ?? [];
    try {
      if (scheme !== 'Bearer' || !token) throw new Error('Missing bearer token');
      const claims = await verifyAccessToken(token, env.JWT_SECRET);
      request.auth = { userId: claims.sub, role: claims.role };
    } catch {
      auditSecurity(request.log, request, 'INVALID_TOKEN');
      await reply.code(401).send({ error: 'Требуется авторизация.' });
    }
  };
}

export async function requireAdmin(request: FastifyRequest, reply: FastifyReply): Promise<void> {
  if (request.auth?.role !== 'ADMIN') {
    auditSecurity(request.log, request, 'ACCESS_DENIED', request.auth?.userId);
    await reply.code(403).send({ error: 'Доступ запрещён.' });
  }
}
