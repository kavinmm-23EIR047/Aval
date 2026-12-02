'use client';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState, useTransition } from 'react';

const SIZES = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'];
const MIN_FLOOR = 500;
const MAX_CEIL = 3500;

export function ShopSidebar({
  categories,
  counts,
}: {
  categories: { name: string; slug: string }[];
  counts: Record<string, number>;
}) {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [pending, start] = useTransition();
  const [mobileOpen, setMobileOpen] = useState(false);

  const [q, setQ] = useState(sp.get('q') || '');
  const [minP, setMinP] = useState(Number(sp.get('min')) || MIN_FLOOR);
  const [maxP, setMaxP] = useState(Number(sp.get('max')) || MAX_CEIL);

  useEffect(() => {
    setQ(sp.get('q') || '');
    setMinP(Number(sp.get('min')) || MIN_FLOOR);
    setMaxP(Number(sp.get('max')) || MAX_CEIL);
  }, [sp]);

  const setParams = (patch: Record<string, string | null>) => {
    const u = new URLSearchParams(sp.toString());
    for (const [k, v] of Object.entries(patch)) {
      if (v) u.set(k, v);
      else u.delete(k);
    }
    u.delete('page');
    start(() => router.push(`${pathname}?${u}`, { scroll: false }));
  };

  const activeCat = sp.get('category') || '';
  const activeSize = sp.get('size') || '';
  const activeSale = sp.get('sale') === '1';
  const hasAny = Boolean(sp.get('q') || sp.get('category') || sp.get('size') || sp.get('min') || sp.get('max') || activeSale);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setParams({ q: q.trim() || null });
  };

  const handlePriceApply = (e: React.FormEvent) => {
    e.preventDefault();
    const lo = Math.min(minP, maxP);
    const hi = Math.max(minP, maxP);
    setParams({
      min: lo > MIN_FLOOR ? String(lo) : null,
      max: hi < MAX_CEIL ? String(hi) : null,
    });
  };

  const sidebarBody = (
    <div className={`space-y-5 transition-opacity ${pending ? 'opacity-65' : ''}`}>
      {/* Search box */}
      <form onSubmit={handleSearch} className="card p-5">
        <h2 className="text-base font-semibold text-ink">Search</h2>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search…"
          aria-label="Search products"
          className="input mt-3 !h-11"
        />
        <button type="submit" className="btn btn-sm mt-3 w-full uppercase tracking-[0.12em]">
          Search
        </button>
      </form>

      {/* Filter by Price */}
      <form onSubmit={handlePriceApply} className="card p-5">
        <h2 className="text-base font-semibold text-ink">Filter by Price</h2>
        <div className="mt-4 space-y-3">
          <div className="flex items-center justify-between text-xs text-muted">
            <span>Min: ₹{minP.toLocaleString('en-IN')}</span>
            <span>Max: ₹{maxP.toLocaleString('en-IN')}</span>
          </div>
          <div className="space-y-2">
            <input
              type="range"
              min={MIN_FLOOR}
              max={MAX_CEIL}
              step={50}
              value={minP}
              onChange={(e) => setMinP(Math.min(Number(e.target.value), maxP))}
              aria-label="Minimum price"
              className="w-full accent-gold cursor-pointer"
            />
            <input
              type="range"
              min={MIN_FLOOR}
              max={MAX_CEIL}
              step={50}
              value={maxP}
              onChange={(e) => setMaxP(Math.max(Number(e.target.value), minP))}
              aria-label="Maximum price"
              className="w-full accent-pink cursor-pointer"
            />
          </div>
          <button type="submit" className="btn btn-sm w-full uppercase tracking-[0.12em]">
            Apply
          </button>
        </div>
      </form>

      {/* Categories vertical list */}
      <div className="card p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-ink">Categories</h2>
          {hasAny && (
            <button
              type="button"
              onClick={() => start(() => router.push('/shop', { scroll: false }))}
              className="text-xs font-medium text-berry hover:underline"
            >
              Reset
            </button>
          )}
        </div>
        <ul className="mt-3 divide-y divide-line border border-line">
          <li>
            <button
              type="button"
              onClick={() => setParams({ category: null })}
              className={`flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm transition ${
                !activeCat ? 'bg-sandal font-semibold text-ink' : 'bg-paper text-muted hover:bg-vanilla hover:text-ink'
              }`}
            >
              <span>All Categories</span>
              <span className="text-xs opacity-70">{counts.__all ?? ''}</span>
            </button>
          </li>
          {categories.map((c) => {
            const on = activeCat === c.slug;
            return (
              <li key={c.slug}>
                <button
                  type="button"
                  onClick={() => setParams({ category: on ? null : c.slug })}
                  className={`flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm transition ${
                    on ? 'bg-sandal font-semibold text-ink' : 'bg-paper text-muted hover:bg-vanilla hover:text-ink'
                  }`}
                >
                  <span>{c.name}</span>
                  <span className="text-xs opacity-70">{counts[c.slug] ?? 0}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Size & Offers */}
      <div className="card p-5">
        <h2 className="text-base font-semibold text-ink">Size</h2>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {SIZES.map((s) => (
            <button
              key={s}
              type="button"
              data-active={activeSize === s}
              onClick={() => setParams({ size: activeSize === s ? null : s })}
              className="chip !h-8 !px-2.5 !text-xs"
            >
              {s}
            </button>
          ))}
        </div>
        <div className="mt-4 border-t border-line pt-4">
          <button
            type="button"
            data-active={activeSale}
            onClick={() => setParams({ sale: activeSale ? null : '1' })}
            className="chip w-full justify-center"
          >
            On sale only
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile filter drawer toggle */}
      <div className="mb-4 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          className="btn btn-ghost btn-sm w-full justify-between"
        >
          <span>{mobileOpen ? 'Hide filters' : 'Search & filters'}</span>
          <span>{mobileOpen ? '−' : '+'}</span>
        </button>
        {mobileOpen && <div className="mt-4">{sidebarBody}</div>}
      </div>

      {/* Desktop sticky sidebar */}
      <aside className="hidden lg:block">{sidebarBody}</aside>
    </>
  );
}

export function ShopSortSelect({ total }: { total: number }) {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [pending, start] = useTransition();

  const onSort = (val: string) => {
    const u = new URLSearchParams(sp.toString());
    if (val) u.set('sort', val);
    else u.delete('sort');
    u.delete('page');
    start(() => router.push(`${pathname}?${u}`, { scroll: false }));
  };

  return (
    <div className={`flex flex-wrap items-center gap-4 ${pending ? 'opacity-60' : ''}`}>
      <span className="text-sm text-muted">
        {total} {total === 1 ? 'item' : 'items'}
      </span>
      <label className="flex items-center gap-2 text-sm">
        <span className="text-muted">Sort by:</span>
        <select
          value={sp.get('sort') || ''}
          onChange={(e) => onSort(e.target.value)}
          className="h-10 rounded-xs border border-line bg-paper px-3 text-sm text-ink outline-none focus:border-gold-deep"
        >
          <option value="">Featured</option>
          <option value="new">Newest</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
        </select>
      </label>
    </div>
  );
}
