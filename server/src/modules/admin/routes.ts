import type { FastifyInstance } from 'fastify';
import { requireAuth, requireAdmin } from '../../middleware/auth.js';

export async function adminRoutes(app: FastifyInstance): Promise<void> {
  app.get('/stats', { preHandler: [requireAuth(app.env), requireAdmin] }, async () => {
    const [users, subscriptions] = await Promise.all([
      app.db.user.count(), app.db.subscription.count({ where: { status: 'ACTIVE' } }),
    ]);
    return { users, activeSubscriptions: subscriptions };
  });
}
