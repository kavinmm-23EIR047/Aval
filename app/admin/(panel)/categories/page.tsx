import { prisma } from '@/lib/prisma';
import { CategoryManager } from '@/components/admin/CategoryManager';

export default async function CategoriesAdmin() {
  const cats = await prisma.category.findMany({ orderBy: { sortOrder: 'asc' }, include: { _count: { select: { products: true } } } });
  return (
    <div className="mx-auto max-w-6xl">
      <CategoryManager categories={cats.map((c) => ({ id: c.id, name: c.name, slug: c.slug, description: c.description, image: c.image, sortOrder: c.sortOrder, active: c.active, count: c._count.products }))} />
    </div>
  );
}
