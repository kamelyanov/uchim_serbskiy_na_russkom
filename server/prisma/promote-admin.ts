import { createDatabase } from '../src/lib/database.js';
import { loadEnv } from '../src/config/env.js';

const email = process.argv[2]?.trim().toLowerCase();
if (!email) throw new Error('Usage: npm run admin:promote -- user@example.com');
const db = createDatabase(loadEnv());
const user = await db.user.update({ where: { email }, data: { role: 'ADMIN' } });
console.log(`Administrator role assigned to user ${user.id}`);
await db.$disconnect();
