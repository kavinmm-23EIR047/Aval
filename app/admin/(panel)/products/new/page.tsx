import { prisma } from '@/lib/prisma';
import { ProductForm } from '@/components/admin/ProductForm';

export default async function NewProduct() {
  const categories = await prisma.category.findMany({ orderBy: { sortOrder: 'asc' }, select: { id: true, name: true } });
  return (
    <div className="mx-auto max-w-6xl">
      <p className="eyebrow">Catalogue</p>
      <h1 className="mb-8 mt-1 text-5xl text-leaf">New product</h1>
      <ProductForm categories={categories} />
    </div>
  );
}
