import { prisma } from '@/lib/prisma';
import { productData } from '@/lib/validators';
import { adminRoute, fail, ok } from '@/lib/api';

export const POST = adminRoute(async (req) => {
  const d = productData(await req.json());
  if (!d.name || !d.price) return fail('Name and price are required.');
  const p = await prisma.product.create({ data: d });
  return ok({ id: p.id });
});
