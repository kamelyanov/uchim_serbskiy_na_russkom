import type { FastifyReply } from 'fastify';
import type { ZodType } from 'zod';

export function parseOrReject<T>(schema: ZodType<T>, value: unknown, reply: FastifyReply): T | undefined {
  const result = schema.safeParse(value);
  if (result.success) return result.data;
  void reply.code(400).send({ error: 'Некорректные данные запроса.', fields: result.error.flatten().fieldErrors });
  return undefined;
}
