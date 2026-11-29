import { prisma } from '@/lib/prisma';
import { categoryData } from '@/lib/validators';
import { adminRoute, fail, ok } from '@/lib/api';

export const POST = adminRoute(async (req) => {
  const d = categoryData(await req.json());
  if (!d.name) return fail('Category name is required.');
  const c = await prisma.category.create({ data: d });
  return ok({ id: c.id });
});
