import { prisma } from '@/lib/prisma';
import { evaluateCoupon } from '@/lib/store';
import { fail, int, ok, str } from '@/lib/api';

export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  const code = str(b.code, 40).toUpperCase();
  if (!code) return fail('Enter a coupon code.');
  const c = await prisma.coupon.findUnique({ where: { code } });
  const r = evaluateCoupon(c, int(b.subtotal));
  if (r.error) return fail(r.error);
  return ok({ code, discount: r.discount, description: c!.description });
}
