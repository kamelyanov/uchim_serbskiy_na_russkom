import { buildApp } from './app.js';
import { loadEnv } from './config/env.js';
import { createDatabase } from './lib/database.js';

const env = loadEnv();
const app = await buildApp({ env, db: createDatabase(env) });
try {
  await app.listen({ host: env.HOST, port: env.PORT });
} catch (error) {
  app.log.error(error);
  process.exit(1);
}
