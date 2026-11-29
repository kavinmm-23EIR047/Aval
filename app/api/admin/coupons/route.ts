import { prisma } from '@/lib/prisma';
import { couponData } from '@/lib/validators';
import { adminRoute, fail, ok } from '@/lib/api';

export const POST = adminRoute(async (req) => {
  const d = couponData(await req.json());
  if (!d.code || !d.value) return fail('Code and value are required.');
  if (d.type === 'percent' && d.value > 100) return fail('Percentage cannot exceed 100.');
  const c = await prisma.coupon.create({ data: d });
  return ok({ id: c.id });
});
