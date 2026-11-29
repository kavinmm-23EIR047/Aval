// Runs only on Vercel (npm picks up the "vercel-build" script there).
//  - With a PostgreSQL DATABASE_URL: the real shop (data is kept).
//  - Without one: DEMO MODE, a built-in sample database so the design can be shown.
//    Demo changes (orders, admin edits) are temporary.
import fs from 'node:fs';
import crypto from 'node:crypto';
import { execSync } from 'node:child_process';

if (!process.env.VERCEL) {
  console.error('This script is for Vercel builds only. Locally use: npm run build');
  process.exit(1);
}

const run = (cmd, env = {}) => execSync(cmd, { stdio: 'inherit', env: { ...process.env, ...env } });
const url = process.env.DATABASE_URL || '';

if (/^postgres(ql)?:\/\//.test(url)) {
  if ((process.env.SESSION_SECRET || '').length < 32) {
    console.error('\nCannot deploy: set SESSION_SECRET to at least 32 random characters (Settings → Environment Variables).\n');
    process.exit(1);
  }
  // edits only Vercel's temporary checkout, never your repository
  const schema = 'prisma/schema.prisma';
  fs.writeFileSync(schema, fs.readFileSync(schema, 'utf8').replace('provider = "sqlite"', 'provider = "postgresql"'));
  const direct = { DATABASE_URL: process.env.DATABASE_URL_UNPOOLED || url };
  run('npx prisma generate');
  run('npx prisma db push --skip-generate', direct); // stops (rather than deleting data) on destructive changes
  run('node prisma/seed.mjs', direct); // only fills what is missing
  run('npx next build');
} else {
  console.log('\n*** DEMO MODE: no PostgreSQL DATABASE_URL, using a built-in sample database. ***');
  console.log('*** Orders and admin changes are temporary. Connect a Neon database for the real shop. ***\n');
  const demo = { DATABASE_URL: 'file:./demo.db' }; // resolves to prisma/demo.db
  fs.rmSync('prisma/demo.db', { force: true });
  run('npx prisma generate', demo);
  run('npx prisma db push --skip-generate', demo);
  run('node prisma/seed.mjs', { ...demo, ADMIN_EMAIL: process.env.ADMIN_EMAIL || 'admin@aval.in', ADMIN_PASSWORD: process.env.ADMIN_PASSWORD || 'admin123' });
  const sessionSecret = process.env.SESSION_SECRET || crypto.randomBytes(48).toString('hex');
  fs.writeFileSync('lib/deploy-mode.json', JSON.stringify({ demo: true, sessionSecret }));
  run('npx next build', demo);
}
