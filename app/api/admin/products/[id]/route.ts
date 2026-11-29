import { prisma } from '@/lib/prisma';
import { adminRoute, fail, ok } from '@/lib/api';
import { productData } from '@/lib/validators';

type Ctx = { params: Promise<{ id: string }> };

export const PUT = adminRoute(async (req: Request, { params }: Ctx) => {
  const id = Number((await params).id);
  const b = await req.json();
  // quick toggles (e.g. active / featured) send a partial body
  if (b.partial) {
    const data: Record<string, boolean | number> = {};
    for (const k of ['active', 'featured', 'isNew'] as const) if (k in b) data[k] = !!b[k];
    if ('stock' in b) data.stock = Math.max(0, Number(b.stock) || 0);
    await prisma.product.update({ where: { id }, data });
    return ok();
  }
  const d = productData(b);
  if (!d.name || !d.price) return fail('Name and price are required.');
  await prisma.product.update({ where: { id }, data: d });
  return ok();
});

export const DELETE = adminRoute(async (_req: Request, { params }: Ctx) => {
  await prisma.product.delete({ where: { id: Number((await params).id) } });
  return ok();
});
