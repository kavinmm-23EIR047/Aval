import { prisma } from '@/lib/prisma';
import { fail, ok, str } from '@/lib/api';

export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  const email = str(b.email, 200).toLowerCase();
  if (!/^\S+@\S+\.\S+$/.test(email)) return fail('Please enter a valid email.');
  await prisma.subscriber.upsert({ where: { email }, update: {}, create: { email } });
  return ok({ message: 'Welcome to the Aval circle ✿' });
}
