import { prisma } from '@/lib/prisma';
import { clearSession, getUser, hashPassword, setSession, verifyPassword } from '@/lib/auth';
import { fail, ok, str } from '@/lib/api';

export async function GET() {
  return ok({ user: await getUser() });
}

// body: { action: 'login' | 'register' | 'logout', name?, email?, password?, phone? }
export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  const action = b.action;
  if (action === 'logout') { await clearSession(); return ok(); }

  const email = str(b.email, 200).toLowerCase();
  const password = String(b.password ?? '');
  if (!/^\S+@\S+\.\S+$/.test(email)) return fail('Please enter a valid email.');
  if (password.length < 6) return fail('Password must be at least 6 characters.');

  if (action === 'register') {
    const name = str(b.name, 100);
    if (!name) return fail('Please tell us your name.');
    if (await prisma.user.findUnique({ where: { email } })) return fail('An account with this email already exists.');
    const u = await prisma.user.create({ data: { name, email, phone: str(b.phone, 20), passwordHash: hashPassword(password) } });
    await setSession(u.id);
    return ok({ user: { id: u.id, name: u.name, email: u.email, role: u.role } });
  }

  const u = await prisma.user.findUnique({ where: { email } });
  if (!u || !verifyPassword(password, u.passwordHash)) return fail('Incorrect email or password.', 401);
  await setSession(u.id);
  return ok({ user: { id: u.id, name: u.name, email: u.email, role: u.role } });
}
