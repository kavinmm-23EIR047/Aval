import 'server-only';
import { NextResponse } from 'next/server';
import { getAdmin } from './auth';

export const ok = (data: unknown = { ok: true }, status = 200) => NextResponse.json(data, { status });
export const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

/** Wrap an admin-only handler: returns 401 unless the session user is an admin. */
export function adminRoute<A extends unknown[]>(fn: (req: Request, ...args: A) => Promise<Response>) {
  return async (req: Request, ...args: A) => {
    if (!(await getAdmin())) return fail('Not authorised', 401);
    try {
      return await fn(req, ...args);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Something went wrong';
      if (msg.includes('Unique constraint')) return fail('That slug / code is already in use.');
      console.error(e);
      return fail(msg, 500);
    }
  };
}

export const int = (v: unknown, d = 0) => (Number.isFinite(Number(v)) ? Math.round(Number(v)) : d);
export const bool = (v: unknown) => v === true || v === 'true' || v === 1 || v === '1' || v === 'on';
export const str = (v: unknown, max = 5000) => String(v ?? '').trim().slice(0, max);
