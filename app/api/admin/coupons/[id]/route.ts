import { prisma } from '@/lib/prisma';
import { adminRoute, fail, ok } from '@/lib/api';
import { couponData } from '@/lib/validators';

type Ctx = { params: Promise<{ id: string }> };

export const PUT = adminRoute(async (req: Request, { params }: Ctx) => {
  const d = couponData(await req.json());
  if (!d.code || !d.value) return fail('Code and value are required.');
  if (d.type === 'percent' && d.value > 100) return fail('Percentage cannot exceed 100.');
  await prisma.coupon.update({ where: { id: Number((await params).id) }, data: d });
  return ok();
});

export const DELETE = adminRoute(async (_req: Request, { params }: Ctx) => {
  await prisma.coupon.delete({ where: { id: Number((await params).id) } });
  return ok();
});
