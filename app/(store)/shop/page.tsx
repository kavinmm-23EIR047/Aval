import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import type { Prisma } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { toView } from '@/lib/store';
import { like } from '@/lib/search';
import { NOINDEX_ROBOTS, SITE_NAME } from '@/lib/seo';
import { ProductCard } from '@/components/store/ProductCard';
import { ShopFilters } from '@/components/store/ShopFilters';
import { EmptyMark } from '@/components/illustrations/Icons';
import { PageHeader } from '@/components/store/PageHeader';

const PER_PAGE = 12;

type SP = Promise<Record<string, string | undefined>>;

export async function generateMetadata({ searchParams }: { searchParams: SP }): Promise<Metadata> {
  const sp = await searchParams;
  if (sp.q) {
    return {
      title: `Search: ${sp.q}`,
      description: `Search results for “${sp.q}” at ${SITE_NAME}, Coimbatore.`,
      robots: NOINDEX_ROBOTS,
    };
  }
  if (sp.category) {
    const cat = await prisma.category.findUnique({ where: { slug: sp.category }, select: { name: true, description: true } });
    if (cat) {
      return {
        title: `${cat.name} Collection`,
        description: cat.description || `Explore handpicked ${cat.name.toLowerCase()} at ${SITE_NAME}, Coimbatore.`,
        alternates: { canonical: `/shop?category=${encodeURIComponent(sp.category)}` },
      };
    }
  }
  return {
    title: 'Shop All Collections',
    description: `Browse every handpicked piece at ${SITE_NAME}, Coimbatore — kurtis, sarees, co-ords, salwar sets, salwar fabrics and soft night wear.`,
    alternates: { canonical: '/shop' },
  };
}

export default async function Shop({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page) || 1);
  const categories = await prisma.category.findMany({ where: { active: true }, orderBy: { sortOrder: 'asc' } });
  const current = categories.find((c) => c.slug === sp.category);

  const where: Prisma.ProductWhereInput = { active: true };
  if (current) where.categoryId = current.id;
  if (sp.q) where.OR = [{ name: like(sp.q) }, { tags: like(sp.q) }, { description: like(sp.q) }];
  if (sp.size) where.sizes = { contains: `"${sp.size}"` };
  if (sp.min || sp.max) where.price = { ...(sp.min ? { gte: Number(sp.min) } : {}), ...(sp.max ? { lte: Number(sp.max) } : {}) };
  if (sp.sale === '1') where.comparePrice = { gt: 0 };

  const orderBy: Prisma.ProductOrderByWithRelationInput[] =
    sp.sort === 'price-asc' ? [{ price: 'asc' }] :
    sp.sort === 'price-desc' ? [{ price: 'desc' }] :
    sp.sort === 'new' ? [{ isNew: 'desc' }, { createdAt: 'desc' }] :
    [{ featured: 'desc' }, { createdAt: 'desc' }];

  const [total, products] = await Promise.all([
    prisma.product.count({ where }),
    prisma.product.findMany({ where, orderBy, include: { category: true }, skip: (page - 1) * PER_PAGE, take: PER_PAGE }),
  ]);
  const pages = Math.ceil(total / PER_PAGE);
  const qs = (p: number) => { const u = new URLSearchParams(sp as Record<string, string>); u.set('page', String(p)); return `/shop?${u}`; };

  return (
    <div>
      <PageHeader title={sp.q ? `Results for “${sp.q}”` : current?.name || 'Shop all'}
        intro={current?.description || (sp.q ? undefined : 'Every piece in the boutique, from everyday kurtis and sarees to soft night wear.')}
        crumbs={[{ href: '/shop', label: 'Shop' }, ...(current ? [{ href: `/shop?category=${current.slug}`, label: current.name }] : [])]} />

      <div className="container-x py-10">
        <Suspense><ShopFilters categories={categories.map((c) => ({ name: c.name, slug: c.slug }))} total={total} /></Suspense>

        {products.length ? (
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4 2xl:gap-x-8">
            {products.map((p, i) => <ProductCard key={p.id} p={toView(p)} index={i} />)}
          </div>
        ) : (
          <div className="flex flex-col items-center py-20 text-center">
            <EmptyMark />
            <p className="mt-6 font-display text-3xl">No pieces match these filters</p>
            <p className="mt-2 text-muted">Remove a filter or browse the full boutique.</p>
            <Link href="/shop" className="btn mt-6">Clear filters</Link>
          </div>
        )}

        {pages > 1 && (
          <nav className="mt-16 flex justify-center gap-2" aria-label="Pagination">
            {Array.from({ length: pages }).map((_, i) => (
              <Link key={i} href={qs(i + 1)} aria-current={page === i + 1 ? 'page' : undefined}
                className={`grid h-11 w-11 place-items-center rounded-xs border text-sm transition ${page === i + 1 ? 'border-ink bg-ink text-ivory' : 'border-line hover:border-green'}`}>
                {i + 1}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
}
