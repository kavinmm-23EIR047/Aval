import 'server-only';
import crypto from 'crypto';
import { cookies } from 'next/headers';
import { prisma } from './prisma';
import mode from './deploy-mode.json';

export const SESSION_COOKIE = 'aval_session';

export function hashPassword(pw: string) {
  const salt = crypto.randomBytes(16).toString('hex');
  return `${salt}:${crypto.scryptSync(pw, salt, 64).toString('hex')}`;
}

export function verifyPassword(pw: string, stored: string) {
  const [salt, hash] = String(stored).split(':');
  if (!salt || !hash) return false;
  const test = crypto.scryptSync(pw, salt, 64);
  const known = Buffer.from(hash, 'hex');
  return known.length === test.length && crypto.timingSafeEqual(known, test);
}

function secret() {
  const s = process.env.SESSION_SECRET || mode.sessionSecret;
  if (s) return s;
  // never sign real sessions with a key that is visible in the source code
  if (process.env.NODE_ENV === 'production') throw new Error('SESSION_SECRET is not set');
  return 'local-development-only';
}

const sign = (data: string) => crypto.createHmac('sha256', secret()).update(data).digest('base64url');

export function createToken(userId: number, days = 14) {
  const payload = `${userId}.${Date.now() + days * 864e5}`;
  return `${payload}.${sign(payload)}`;
}

export function readToken(token?: string | null): number | null {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const expected = sign(`${parts[0]}.${parts[1]}`);
  if (expected.length !== parts[2].length || !crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(parts[2]))) return null;
  if (Number(parts[1]) < Date.now()) return null;
  return Number(parts[0]);
}

export async function setSession(userId: number) {
  (await cookies()).set(SESSION_COOKIE, createToken(userId), {
    httpOnly: true, sameSite: 'lax', path: '/', secure: process.env.NODE_ENV === 'production', maxAge: 14 * 86400,
  });
}

export async function clearSession() {
  (await cookies()).delete(SESSION_COOKIE);
}

export async function getUser() {
  const id = readToken((await cookies()).get(SESSION_COOKIE)?.value);
  if (!id) return null;
  return prisma.user.findUnique({ where: { id }, select: { id: true, name: true, email: true, phone: true, role: true } });
}

export async function getAdmin() {
  const u = await getUser();
  return u?.role === 'admin' ? u : null;
}
