import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { ProductTable } from '@/components/admin/ProductTable';

export default async function ProductsAdmin() {
  const [products, categories] = await Promise.all([
    prisma.product.findMany({ include: { category: true }, orderBy: { createdAt: 'desc' } }),
    prisma.category.findMany({ orderBy: { sortOrder: 'asc' }, select: { id: true, name: true } }),
  ]);
  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="eyebrow">Catalogue</p><h1 className="mt-1 text-5xl text-leaf">Products</h1></div>
        <Link href="/admin/products/new" className="btn">＋ Add product</Link>
      </div>
      <ProductTable
        categories={categories}
        products={products.map((p) => ({
          id: p.id, name: p.name, slug: p.slug, price: p.price, stock: p.stock, active: p.active, featured: p.featured, isNew: p.isNew,
          image: JSON.parse(p.images)[0] || '', categoryId: p.categoryId, category: p.category?.name || '—',
        }))}
      />
    </div>
  );
}
