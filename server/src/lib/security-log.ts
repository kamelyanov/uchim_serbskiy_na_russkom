import type { FastifyBaseLogger, FastifyRequest } from 'fastify';

export type SecurityEvent = 'LOGIN_FAILED' | 'RATE_LIMITED' | 'ACCESS_DENIED' | 'INVALID_TOKEN' | 'REFRESH_REUSED' | 'PRICE_MISMATCH';

export function auditSecurity(logger: FastifyBaseLogger, request: FastifyRequest, event: SecurityEvent, userId?: string): void {
  logger.warn({ securityEvent: event, requestId: request.id, ip: request.ip, userId }, 'Security event');
}
