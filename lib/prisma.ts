import fs from 'fs';
import os from 'os';
import path from 'path';
import { PrismaClient } from '@prisma/client';
import mode from './deploy-mode.json';

/**
 * Demo mode (Vercel without a database): the build ships a ready-made SQLite file.
 * The deployment's files are read-only, so each server copy works on its own copy in the temp folder.
 * Changes there (orders, edits) are temporary and reset when Vercel restarts the server.
 */
function demoUrl() {
  if (!mode.demo) return undefined;
  const target = path.join(os.tmpdir(), 'aval-demo.db');
  if (!fs.existsSync(target)) fs.copyFileSync(path.join(process.cwd(), 'prisma', 'demo.db'), target);
  const url = `file:${target}`;
  process.env.DATABASE_URL = url;
  return url;
}

const g = globalThis as unknown as { prisma?: PrismaClient };
const url = demoUrl();
export const prisma = g.prisma ?? new PrismaClient(url ? { datasourceUrl: url } : undefined);
if (process.env.NODE_ENV !== 'production') g.prisma = prisma;
