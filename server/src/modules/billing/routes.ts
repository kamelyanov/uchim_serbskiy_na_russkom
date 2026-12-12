import type { FastifyInstance, FastifyRequest } from 'fastify';
import Stripe from 'stripe';
import type { Prisma } from '../../generated/prisma/client.js';
import { z } from 'zod';
import { requireAuth } from '../../middleware/auth.js';
import { parseOrReject } from '../../lib/validation.js';
import { auditSecurity } from '../../lib/security-log.js';

const checkoutSchema = z.object({ priceId: z.string().min(1).max(80) }).strict();

function getStripe(request: FastifyRequest): Stripe {
  const key = request.server.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error('Stripe is not configured');
  return new Stripe(key);
}

export async function billingRoutes(app: FastifyInstance): Promise<void> {
  app.post('/checkout', { preHandler: requireAuth(app.env), config: { rateLimit: { max: 10, timeWindow: '1 minute' } } }, async (request, reply) => {
    const body = parseOrReject(checkoutSchema, request.body, reply);
    if (!body) return;
    if (!app.env.STRIPE_SECRET_KEY || !app.env.STRIPE_SUCCESS_URL || !app.env.STRIPE_CANCEL_URL) {
      return reply.code(503).send({ error: 'Платежи временно недоступны.' });
    }
    const price = await app.db.price.findUnique({ where: { id: body.priceId } });
    if (!price?.active) return reply.code(404).send({ error: 'Тариф не найден.' });
    const order = await app.db.order.create({ data: {
      userId: request.auth!.userId, priceId: price.id, amountCents: price.amountCents, currency: price.currency,
    } });
    const session = await getStripe(request).checkout.sessions.create({
      mode: 'subscription', line_items: [{ price: price.providerPriceId, quantity: 1 }],
      success_url: app.env.STRIPE_SUCCESS_URL, cancel_url: app.env.STRIPE_CANCEL_URL,
      metadata: { orderId: order.id, userId: order.userId, priceId: price.id },
    });
    await app.db.order.update({ where: { id: order.id }, data: { providerCheckoutId: session.id } });
    return { url: session.url };
  });

  app.post('/webhook', { config: { rawBody: true } }, async (request, reply) => {
    if (!app.env.STRIPE_WEBHOOK_SECRET || !app.env.STRIPE_SECRET_KEY) return reply.code(503).send();
    const signature = request.headers['stripe-signature'];
    if (typeof signature !== 'string' || !Buffer.isBuffer(request.body)) return reply.code(400).send();
    let event: Stripe.Event;
    try {
      event = getStripe(request).webhooks.constructEvent(request.body, signature, app.env.STRIPE_WEBHOOK_SECRET);
    } catch {
      auditSecurity(request.log, request, 'INVALID_TOKEN');
      return reply.code(400).send();
    }
    try {
      await app.db.$transaction(async (tx) => {
        await tx.webhookEvent.create({ data: { id: event.id } });
        if (event.type === 'checkout.session.completed') await processCheckout(tx, request, event.data.object);
        if (event.type === 'customer.subscription.updated' || event.type === 'customer.subscription.deleted') await processSubscription(tx, event.data.object);
      });
    } catch (error) {
      if (typeof error === 'object' && error && 'code' in error && error.code === 'P2002') return { received: true };
      throw error;
    }
    return { received: true };
  });
}

async function processSubscription(db: Prisma.TransactionClient, subscription: Stripe.Subscription): Promise<void> {
  const status = subscription.status === 'active' || subscription.status === 'trialing' ? 'ACTIVE'
    : subscription.status === 'past_due' ? 'PAST_DUE' : 'CANCELLED';
  const periodEnd = subscription.items.data[0]?.current_period_end;
  await db.subscription.updateMany({ where: { providerSubscriptionId: subscription.id }, data: {
    status, currentPeriodEnd: periodEnd ? new Date(periodEnd * 1000) : null,
  } });
}

async function processCheckout(db: Prisma.TransactionClient, request: FastifyRequest, session: Stripe.Checkout.Session): Promise<void> {
  const { orderId, userId, priceId } = session.metadata ?? {};
  if (!orderId || !userId || !priceId || typeof session.subscription !== 'string') return;
  const order = await db.order.findUnique({ where: { id: orderId }, include: { price: true } });
  if (!order || order.userId !== userId || order.priceId !== priceId || session.amount_total !== order.amountCents || session.currency?.toUpperCase() !== order.currency) {
    auditSecurity(request.log, request, 'PRICE_MISMATCH', userId);
    return;
  }
  await Promise.all([
    db.order.update({ where: { id: order.id }, data: { status: 'ACTIVE', providerPaymentId: typeof session.payment_intent === 'string' ? session.payment_intent : null } }),
    db.subscription.upsert({
      where: { providerSubscriptionId: session.subscription },
      create: { userId, priceId, providerSubscriptionId: session.subscription, providerCustomerId: typeof session.customer === 'string' ? session.customer : null, status: 'ACTIVE', currentPeriodEnd: null },
      update: { status: 'ACTIVE' },
    }),
  ]);
}
