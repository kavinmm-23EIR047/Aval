// Runs only on Vercel (npm picks up the "vercel-build" script there).
// Local development keeps SQLite; Vercel needs a hosted PostgreSQL database.
import fs from 'node:fs';
import { execSync } from 'node:child_process';

const url = process.env.DATABASE_URL || '';
const problems = [];
if (!/^postgres(ql)?:\/\//.test(url)) {
  problems.push('DATABASE_URL must be a PostgreSQL connection string. In Vercel: Storage → Create Database → Neon, then connect it to this project.');
}
if ((process.env.SESSION_SECRET || '').length < 32) {
  problems.push('SESSION_SECRET must be set to at least 32 random characters (Settings → Environment Variables).');
}
if (problems.length) {
  console.error('\nCannot deploy yet:\n- ' + problems.join('\n- ') + '\n');
  process.exit(1);
}

// This edits only Vercel's temporary checkout, never your repository.
const schema = 'prisma/schema.prisma';
fs.writeFileSync(schema, fs.readFileSync(schema, 'utf8').replace('provider = "sqlite"', 'provider = "postgresql"'));

const run = (cmd, env = {}) => execSync(cmd, { stdio: 'inherit', env: { ...process.env, ...env } });
// table changes and seeding go over the direct (non-pooled) connection when the host provides one
const direct = { DATABASE_URL: process.env.DATABASE_URL_UNPOOLED || url };

run('npx prisma generate');
run('npx prisma db push --skip-generate', direct); // stops (rather than deleting data) on destructive changes
run('node prisma/seed.mjs', direct); // only fills what is missing
run('npx next build');
