'use client';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useState, useTransition } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const SIZES = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'];
const PRICES = [
  { label: 'Under ₹1,000', min: '', max: '1000' },
  { label: '₹1,000 – ₹1,800', min: '1000', max: '1800' },
  { label: '₹1,800 – ₹2,500', min: '1800', max: '2500' },
  { label: 'Above ₹2,500', min: '2500', max: '' },
];

export function ShopFilters({ categories, total }: { categories: { name: string; slug: string }[]; total: number }) {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [pending, start] = useTransition();
  const [open, setOpen] = useState(false);

  const set = (patch: Record<string, string | null>) => {
    const u = new URLSearchParams(sp.toString());
    for (const [k, v] of Object.entries(patch)) (v ? u.set(k, v) : u.delete(k));
    u.delete('page');
    start(() => router.push(`${pathname}?${u}`, { scroll: false }));
  };
  const active = (k: string, v: string) => (sp.get(k) || '') === v;
  const filterCount = ['size', 'min', 'max', 'sale'].filter((k) => sp.get(k)).length;

  return (
    <div className={`transition-opacity ${pending ? 'opacity-60' : ''}`}>
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none]">
        <button className="chip shrink-0" data-active={!sp.get('category')} onClick={() => set({ category: null })}>All</button>
        {categories.map((c) => (
          <button key={c.slug} className="chip shrink-0" data-active={active('category', c.slug)} onClick={() => set({ category: c.slug })}>{c.name}</button>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-line py-3">
        <button onClick={() => setOpen((o) => !o)} className="flex items-center gap-2 text-sm font-medium" aria-expanded={open}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 6h16M7 12h10M10 18h4" /></svg>
          Filters {filterCount > 0 && <span className="grid h-5 w-5 place-items-center rounded-full bg-pink-deep text-[10px] text-white">{filterCount}</span>}
        </button>
        <p className="text-sm text-muted">{total} {total === 1 ? 'piece' : 'pieces'}</p>
        <label className="flex items-center gap-2 text-sm">
          <span className="text-muted">Sort</span>
          <select value={sp.get('sort') || ''} onChange={(e) => set({ sort: e.target.value || null })} className="rounded-full border border-line bg-paper px-3 py-2 outline-none">
            <option value="">Featured</option>
            <option value="new">Newest</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </label>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="grid gap-8 py-6 md:grid-cols-3">
              <div>
                <p className="eyebrow mb-3">Size</p>
                <div className="flex flex-wrap gap-2">
                  {SIZES.map((s) => <button key={s} className="chip" data-active={active('size', s)} onClick={() => set({ size: active('size', s) ? null : s })}>{s}</button>)}
                </div>
              </div>
              <div>
                <p className="eyebrow mb-3">Price</p>
                <div className="flex flex-wrap gap-2">
                  {PRICES.map((p) => {
                    const on = (sp.get('min') || '') === p.min && (sp.get('max') || '') === p.max;
                    return <button key={p.label} className="chip" data-active={on} onClick={() => set(on ? { min: null, max: null } : { min: p.min || null, max: p.max || null })}>{p.label}</button>;
                  })}
                </div>
              </div>
              <div>
                <p className="eyebrow mb-3">Offers</p>
                <button className="chip" data-active={active('sale', '1')} onClick={() => set({ sale: active('sale', '1') ? null : '1' })}>On sale</button>
                {filterCount > 0 && (
                  <button className="ml-3 text-sm text-pink-deep underline underline-offset-4" onClick={() => set({ size: null, min: null, max: null, sale: null })}>Clear all</button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
