import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { ProductForm } from '@/components/admin/ProductForm';

export default async function EditProduct({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ created?: string }> }) {
  const id = Number((await params).id);
  const [p, categories] = await Promise.all([
    prisma.product.findUnique({ where: { id } }),
    prisma.category.findMany({ orderBy: { sortOrder: 'asc' }, select: { id: true, name: true } }),
  ]);
  if (!p) notFound();
  const created = (await searchParams).created;
  return (
    <div className="mx-auto max-w-6xl">
      <p className="eyebrow">Catalogue</p>
      <h1 className="mt-1 text-5xl text-leaf">{p.name}</h1>
      {created && <p className="mt-3 rounded-xs bg-leaf/10 px-4 py-3 text-sm text-leaf">Product created — it’s live in the store{p.active ? '' : ' once you make it visible'}.</p>}
      <div className="mt-8">
        <ProductForm
          categories={categories}
          initial={{
            id: p.id, name: p.name, slug: p.slug, description: p.description, details: p.details, categoryId: p.categoryId,
            price: p.price, comparePrice: p.comparePrice, stock: p.stock, tags: p.tags, featured: p.featured, isNew: p.isNew, active: p.active,
            sizes: JSON.parse(p.sizes), colors: JSON.parse(p.colors), images: JSON.parse(p.images),
          }}
        />
      </div>
    </div>
  );
}
