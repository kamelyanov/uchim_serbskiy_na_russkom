import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import type { Prisma } from '../../generated/prisma/client.js';
import { requireAuth } from '../../middleware/auth.js';
import { parseOrReject } from '../../lib/validation.js';

const schema = z.object({
  dailyGoal: z.union([z.literal(5), z.literal(10), z.literal(20), z.literal(30)]),
  script: z.enum(['latin', 'cyrillic']), palette: z.enum(['light', 'dark', 'sepia', 'amoled', 'contrast']),
  tts: z.record(z.string(), z.unknown()),
}).strict();
const defaults = { dailyGoal: 10, script: 'latin', palette: 'light', tts: {} };

export async function settingsRoutes(app: FastifyInstance): Promise<void> {
  const auth = requireAuth(app.env);
  app.get('/', { preHandler: auth }, async (request) => {
    const settings = await app.db.userSettings.findUnique({ where: { userId: request.auth!.userId } });
    return settings ? { dailyGoal: settings.dailyGoal, script: settings.script, palette: settings.palette, tts: settings.tts } : defaults;
  });

  app.patch('/', { preHandler: auth }, async (request, reply) => {
    const body = parseOrReject(schema.partial(), request.body, reply);
    if (!body) return;
    const userId = request.auth!.userId;
    const data = { ...body, tts: body.tts as Prisma.InputJsonValue | undefined };
    return app.db.userSettings.upsert({ where: { userId }, create: { userId, ...defaults, ...data }, update: data });
  });
}
