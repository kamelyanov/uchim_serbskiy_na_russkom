import { createDatabase } from '../src/lib/database.js';
import { loadEnv } from '../src/config/env.js';

const db = createDatabase(loadEnv());
await db.price.upsert({
  where: { id: 'premium-monthly' },
  create: { id: 'premium-monthly', providerPriceId: process.env.STRIPE_PRICE_ID ?? '', name: 'Премиум на месяц', amountCents: 99000, currency: 'RUB', interval: 'month' },
  update: { providerPriceId: process.env.STRIPE_PRICE_ID ?? '', active: true },
});
await db.$disconnect();
