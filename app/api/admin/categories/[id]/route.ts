import { prisma } from '@/lib/prisma';
import { adminRoute, fail, ok } from '@/lib/api';
import { categoryData } from '@/lib/validators';

type Ctx = { params: Promise<{ id: string }> };

export const PUT = adminRoute(async (req: Request, { params }: Ctx) => {
  const d = categoryData(await req.json());
  if (!d.name) return fail('Category name is required.');
  await prisma.category.update({ where: { id: Number((await params).id) }, data: d });
  return ok();
});

export const DELETE = adminRoute(async (_req: Request, { params }: Ctx) => {
  // products in this category stay, but become uncategorised
  await prisma.category.delete({ where: { id: Number((await params).id) } });
  return ok();
});
