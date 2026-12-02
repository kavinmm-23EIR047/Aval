import Link from 'next/link';
import { Suspense } from 'react';
import { CATEGORIES, PRODUCTS } from '@/lib/catalog';
import { ProductCard } from '@/components/store/ProductCard';
import { ShopSidebar, ShopSortSelect } from '@/components/store/ShopSidebar';
import { EmptyMark } from '@/components/illustrations/Icons';

export const metadata = { title: 'Shop' };
const PER_PAGE = 12;

type SP = Promise<Record<string, string | undefined>>;

export default async function Shop({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page) || 1);
  const categories = CATEGORIES.filter((c) => c.active);
  const current = categories.find((c) => c.slug === sp.category);

  const counts: Record<string, number> = { __all: PRODUCTS.filter((p) => p.active).length };
  for (const c of categories) {
    counts[c.slug] = PRODUCTS.filter((p) => p.active && p.categoryId === c.id).length;
  }

  let filtered = PRODUCTS.filter((p) => p.active);
  if (current) filtered = filtered.filter((p) => p.categoryId === current.id);
  if (sp.q) {
    const q = sp.q.toLowerCase();
    filtered = filtered.filter((p) => p.name.toLowerCase().includes(q) || p.tags.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
  }
  if (sp.size) filtered = filtered.filter((p) => p.sizes.includes(sp.size!));
  if (sp.min) filtered = filtered.filter((p) => p.price >= Number(sp.min));
  if (sp.max) filtered = filtered.filter((p) => p.price <= Number(sp.max));
  if (sp.sale === '1') filtered = filtered.filter((p) => p.comparePrice > p.price);

  filtered = [...filtered].sort((a, b) => {
    if (sp.sort === 'price-asc') return a.price - b.price;
    if (sp.sort === 'price-desc') return b.price - a.price;
    if (sp.sort === 'new') return Number(b.isNew) - Number(a.isNew) || b.id - a.id;
    return Number(b.featured) - Number(a.featured) || b.id - a.id;
  });

  const total = filtered.length;
  const products = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const pages = Math.ceil(total / PER_PAGE);
  const qs = (p: number) => {
    const u = new URLSearchParams(sp as Record<string, string>);
    u.set('page', String(p));
    return `/shop?${u}`;
  };

  return (
    <div className="container-x py-10 md:py-14">
      <nav className="mb-6 text-[13px] text-muted" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-ink">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/shop" className="hover:text-ink">Shop</Link>
        {current && (
          <>
            <span className="mx-2">/</span>
            <span className="text-ink">{current.name}</span>
          </>
        )}
      </nav>

      <div className="grid gap-8 lg:grid-cols-[270px_1fr] lg:items-start lg:gap-10">
        <Suspense fallback={<div className="h-96" />}>
          <ShopSidebar categories={categories.map((c) => ({ name: c.name, slug: c.slug }))} counts={counts} />
        </Suspense>

        <div>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
            <h1 className="t-h3 text-ink">{sp.q ? `Results for “${sp.q}”` : current?.name || 'Shop'}</h1>
            <Suspense fallback={null}>
              <ShopSortSelect total={total} />
            </Suspense>
          </div>

          {products.length ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-5">
              {products.map((p, i) => (
                <div key={p.id} className="border border-line bg-paper p-3">
                  <ProductCard p={p} index={i} />
                </div>
              ))}
            </div>
          ) : (
            <div className="card flex flex-col items-center py-20 text-center">
              <EmptyMark />
              <p className="mt-6 text-2xl font-semibold text-ink">No matching pieces</p>
              <p className="mt-2 text-muted">Try adjusting or clearing your filters.</p>
              <Link href="/shop" className="btn mt-6">Clear filters</Link>
            </div>
          )}

          {pages > 1 && (
            <nav className="mt-12 flex justify-center gap-2" aria-label="Pagination">
              {Array.from({ length: pages }).map((_, i) => (
                <Link
                  key={i}
                  href={qs(i + 1)}
                  aria-current={page === i + 1 ? 'page' : undefined}
                  className={`grid h-10 w-10 place-items-center rounded-xs border text-sm transition ${
                    page === i + 1 ? 'border-ink bg-ink text-vanilla' : 'border-line bg-paper hover:border-ink'
                  }`}
                >
                  {i + 1}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </div>
    </div>
  );
}
