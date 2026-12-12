import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import type { Prisma } from '../../generated/prisma/client.js';
import { requireAuth } from '../../middleware/auth.js';
import { parseOrReject } from '../../lib/validation.js';
import { summarizeProgress } from './summary.js';

const itemType = z.enum(['LESSON', 'VOCABULARY', 'GRAMMAR', 'SECTION']);
const itemId = z.string().trim().min(1).max(160).regex(/^[\w:./-]+$/);
const progressSchema = z.object({
  itemType, itemId, completed: z.boolean().default(true), mistakes: z.number().int().min(0).max(1000).default(0),
  metadata: z.record(z.string(), z.unknown()).optional(),
}).strict();
const batchSchema = z.object({ entries: z.array(progressSchema).max(1000) }).strict();

export async function progressRoutes(app: FastifyInstance): Promise<void> {
  const auth = requireAuth(app.env);
  app.get('/', { preHandler: auth }, async (request) => {
    const entries = await app.db.userProgress.findMany({ where: { userId: request.auth!.userId }, orderBy: { updatedAt: 'asc' } });
    return {
      entries: entries.map(({ itemType, itemId, completed, xp, mistakes, metadata }) => ({ itemType, itemId, completed, xp, mistakes, metadata })),
      totals: summarizeProgress(entries),
    };
  });

  app.put('/', { preHandler: auth }, async (request, reply) => {
    const body = parseOrReject(progressSchema, request.body, reply);
    if (!body) return;
    const userId = request.auth!.userId;
    const where = { userId_itemType_itemId: { userId, itemType: body.itemType, itemId: body.itemId } };
    const current = await app.db.userProgress.findUnique({ where });
    const xp = body.itemType === 'LESSON' && body.completed ? (current?.completed ? current.xp : 10) : (current?.xp ?? 0);
    const entry = await app.db.userProgress.upsert({
      where,
      create: { userId, ...body, metadata: body.metadata as Prisma.InputJsonValue, xp },
      update: { completed: body.completed, mistakes: body.mistakes, metadata: body.metadata as Prisma.InputJsonValue, xp },
    });
    return { itemType: entry.itemType, itemId: entry.itemId, completed: entry.completed, xp: entry.xp, mistakes: entry.mistakes };
  });

  app.post('/sync', { preHandler: auth }, async (request, reply) => {
    const body = parseOrReject(batchSchema, request.body, reply);
    if (!body) return;
    const userId = request.auth!.userId;
    await app.db.$transaction(body.entries.map((entry) => app.db.userProgress.upsert({
      where: { userId_itemType_itemId: { userId, itemType: entry.itemType, itemId: entry.itemId } },
      create: { userId, ...entry, metadata: entry.metadata as Prisma.InputJsonValue, xp: entry.itemType === 'LESSON' && entry.completed ? 10 : 0 },
      update: { completed: entry.completed, mistakes: entry.mistakes, metadata: entry.metadata as Prisma.InputJsonValue },
    })));
    return { synced: body.entries.length };
  });
}
