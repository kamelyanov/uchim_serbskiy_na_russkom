import type { PrismaClient } from '../src/generated/prisma/client.js';
import { loadEnv } from '../src/config/env.js';

export const env = loadEnv({
  NODE_ENV: 'test', DATABASE_URL: 'postgresql://localhost/test', JWT_SECRET: 'test-secret-with-at-least-32-characters', CORS_ORIGINS: 'http://localhost:3000',
});

export function mockDb(overrides: Record<string, unknown> = {}): PrismaClient {
  return { $disconnect: async () => undefined, ...overrides } as unknown as PrismaClient;
}
