import type { PrismaClient } from '../generated/prisma/client.js';
import type { Env } from '../config/env.js';

declare module 'fastify' {
  interface FastifyInstance {
    db: PrismaClient;
    env: Env;
  }
}
