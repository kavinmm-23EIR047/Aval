'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PRODUCTS } from '@/lib/catalog';
import { Wordmark } from '../illustrations/Wordmark';
import { useCart } from './CartProvider';
import { inr } from '@/lib/format';

type Cat = { name: string; slug: string; image?: string };

const Icon = {
  search: <path d="M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm9.5 16-4.6-4.6" />,
  user: <><circle cx="12" cy="8" r="3.6" /><path d="M4.5 20.5c1.4-3.6 4.2-5.5 7.5-5.5s6.1 1.9 7.5 5.5" /></>,
  heart: <path d="M12 20s-7-4.4-8.5-9A4.6 4.6 0 0 1 12 6.5 4.6 4.6 0 0 1 20.5 11C19 15.6 12 20 12 20Z" />,
  bag: <><path d="M5 8.5h14l-1.2 11.5H6.2L5 8.5Z" /><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5" /></>,
  menu: <path d="M3.5 8h17M3.5 16h17" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
};
export const Svg = ({ d, className = 'h-[22px] w-[22px]' }: { d: React.ReactNode; className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{d}</svg>
);

export function Header({ categories, announcement }: { categories: Cat[]; announcement: string }) {
  const { count, setDrawer, wishlist } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [mega, setMega] = useState(false);
  const pathname = usePathname();
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => { setMenu(false); setSearch(false); setMega(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenu(false); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [menu]);

  const openMega = () => { clearTimeout(closeTimer.current); setMega(true); };
  const closeMega = () => { closeTimer.current = setTimeout(() => setMega(false), 120); };

  const nav = [
    { href: '/#categories', label: 'Categories' },
    { href: '/shop', label: 'Products' },
    { href: '/about', label: 'About us' },
  ];

  return (
    <>
      {announcement && (
        <div className="border-b border-line bg-vanilla px-4 py-2 text-center text-xs font-medium text-muted">
          {announcement}
        </div>
      )}
      <header className={`sticky top-0 z-50 border-b transition-[background,border-color,box-shadow] duration-500 ${scrolled ? 'border-line bg-vanilla/92 backdrop-blur-md' : 'border-transparent bg-vanilla'}`}
        onMouseLeave={closeMega}>
        <div className={`container-x grid grid-cols-[1fr_auto_1fr] items-center transition-[height] duration-500 ${scrolled ? 'h-16' : 'h-20 xl:h-24'}`}>
          <div className="flex items-center gap-8">
            <button className="-ml-1 p-1 lg:hidden" onClick={() => setMenu(true)} aria-label="Open menu"><Svg d={Icon.menu} /></button>
            <nav className="hidden items-center gap-8 text-[14.5px] font-medium lg:flex">
              <button onMouseEnter={openMega} onFocus={openMega} onClick={() => setMega((m) => !m)} aria-expanded={mega}
                className="flex items-center gap-1.5 py-2 transition hover:text-pink-deep">
                Shop
                <motion.svg animate={{ rotate: mega ? 180 : 0 }} viewBox="0 0 12 12" className="h-2.5 w-2.5"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" /></motion.svg>
              </button>
              {nav.map((n) => <Link key={n.href} href={n.href} className="link-u py-2 transition hover:text-pink-deep">{n.label}</Link>)}
            </nav>
          </div>

          <Link href="/" className="pt-1.5" aria-label="Aval home">
            <Wordmark size={scrolled ? 32 : 40} tone="gold" />
          </Link>

          <div className="flex items-center justify-end gap-1 sm:gap-2">
            <IconBtn label="Search" onClick={() => setSearch(true)}><Svg d={Icon.search} /></IconBtn>
            <Link href="/account" aria-label="Account" className="hidden h-10 w-10 place-items-center rounded-full transition hover:bg-sandal sm:grid"><Svg d={Icon.user} /></Link>
            <Link href="/wishlist" aria-label="Wishlist" className="relative hidden h-10 w-10 place-items-center rounded-full transition hover:bg-sandal sm:grid">
              <Svg d={Icon.heart} />
              {wishlist.length > 0 && <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-pink" />}
            </Link>
            <IconBtn label={`Bag, ${count} items`} onClick={() => setDrawer(true)}>
              <Svg d={Icon.bag} />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span key={count} initial={{ scale: 0 }} animate={{ scale: [0, 1.3, 1] }} exit={{ scale: 0 }}
                    className="absolute right-0.5 top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-pink px-1 text-[10px] font-bold text-vanilla">
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </IconBtn>
          </div>
        </div>

        {/* mega menu */}
        <AnimatePresence>
          {mega && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}
              onMouseEnter={openMega} onMouseLeave={closeMega}
              className="absolute inset-x-0 top-full hidden border-y border-line bg-vanilla lg:block">
              <div className="container-x grid grid-cols-[1.2fr_1fr] gap-12 py-10">
                <ul className="grid grid-cols-2 gap-x-10">
                  <li className="col-span-2 mb-3"><Link href="/shop" className="t-kicker">Shop all</Link></li>
                  {categories.map((c, i) => (
                    <motion.li key={c.slug} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }}>
                      <Link href={`/shop?category=${c.slug}`} className="group flex items-center justify-between border-b border-line py-3 font-display text-2xl">
                        {c.name}
                        <span className="text-base text-muted opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100">↗</span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
                <div className="grid grid-cols-2 gap-5">
                  {[
                    { href: '/shop?category=threefold-grace', img: '/images/catalog/cat-threefold-grace.jpeg', t: 'Threefold Grace' },
                    { href: '/shop?category=cool-set', img: '/images/catalog/cat-cool-set.jpeg', t: 'Cool Set' },
                  ].map((f) => (
                    <Link key={f.href} href={f.href} className="group block border border-line bg-paper p-3 transition hover:border-ink">
                      <div className="arch aspect-[4/4.5] overflow-hidden bg-sandal">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={f.img} alt={f.t} className="h-full w-full object-cover object-top transition duration-[1.1s] group-hover:scale-105" />
                      </div>
                      <div className="mt-3 flex items-center justify-between px-1">
                        <p className="text-lg font-medium text-ink">{f.t}</p>
                        <span className="text-sm text-muted transition group-hover:translate-x-1 group-hover:text-pink-deep">→</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* mobile menu */}
      <AnimatePresence>
        {menu && (
          <>
            <motion.div
              className="fixed inset-0 z-[60] bg-ink/25 backdrop-blur-[2px] lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenu(false)}
            />
            <motion.aside
              role="dialog"
              aria-label="Mobile navigation"
              className="fixed inset-y-0 left-0 z-[61] flex w-[88vw] max-w-[380px] flex-col border-r border-line bg-vanilla shadow-2xl lg:hidden"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            >
              <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5">
                <Wordmark size={28} tone="gold" />
                <button
                  onClick={() => setMenu(false)}
                  aria-label="Close menu"
                  className="grid h-9 w-9 place-items-center rounded-full text-ink transition hover:bg-sandal"
                >
                  <Svg d={Icon.close} className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-5 py-5">
                <ul className="divide-y divide-line border-y border-line">
                  {[
                    { href: '/', label: 'Home' },
                    { href: '/shop', label: 'Shop all' },
                    { href: '/about', label: 'About us' },
                    { href: '/wishlist', label: 'Wishlist', count: wishlist.length },
                  ].map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMenu(false)}
                        className="flex items-center justify-between py-3 text-[15px] font-medium text-ink transition hover:text-berry"
                      >
                        <span className="flex items-center gap-2">
                          {item.label}
                          {item.count ? (
                            <span className="rounded-full bg-pink/15 px-2 py-0.5 text-[11px] font-semibold text-berry">
                              {item.count}
                            </span>
                          ) : null}
                        </span>
                        <span className="text-xs text-muted">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-deep">
                    Categories
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {categories.map((c) => (
                      <Link
                        key={c.slug}
                        href={`/shop?category=${c.slug}`}
                        onClick={() => setMenu(false)}
                        className="truncate border border-line bg-paper px-3 py-2.5 text-[13px] font-medium text-ink transition hover:border-gold hover:bg-sandal/60"
                      >
                        {c.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </nav>

              <div className="grid shrink-0 grid-cols-2 gap-3 border-t border-line bg-paper px-5 py-4">
                <Link href="/account" onClick={() => setMenu(false)} className="btn btn-sm">
                  Account
                </Link>
                <Link href="/track" onClick={() => setMenu(false)} className="btn btn-ghost btn-sm">
                  Track order
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <SearchOverlay open={search} onClose={() => setSearch(false)} />
    </>
  );
}

function IconBtn({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return <button onClick={onClick} aria-label={label} className="relative grid h-10 w-10 place-items-center rounded-full transition hover:bg-sandal">{children}</button>;
}

function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState('');
  const [results, setResults] = useState<{ name: string; slug: string; price: number; image: string }[]>([]);
  const ref = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => { if (open) setTimeout(() => ref.current?.focus(), 200); else { setQ(''); setResults([]); } }, [open]);
  useEffect(() => {
    const query = q.trim().toLowerCase();
    if (query.length < 2) { setResults([]); return; }
    const hits = PRODUCTS
      .filter((p) => p.active && (p.name.toLowerCase().includes(query) || p.tags.toLowerCase().includes(query) || p.description.toLowerCase().includes(query)))
      .slice(0, 6)
      .map((p) => ({ name: p.name, slug: p.slug, price: p.price, image: p.images[0] || '' }));
    setResults(hits);
  }, [q]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <div className="fixed inset-0 z-[69] bg-ink/25 backdrop-blur-[1px]" onClick={onClose} />
          <motion.div className="fixed inset-x-0 top-0 z-[70] border-b border-line bg-vanilla" initial={{ y: '-100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }} transition={{ duration: 0.45, ease: [0.7, 0, 0.2, 1] }}>
            <div className="container-x py-8 md:py-12">
              <form className="flex items-center gap-4 border-b border-ink pb-3"
                onSubmit={(e) => { e.preventDefault(); if (q.trim()) { router.push(`/shop?q=${encodeURIComponent(q.trim())}`); onClose(); } }}>
                <Svg d={Icon.search} className="h-6 w-6 shrink-0" />
                <input ref={ref} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search kurtis, co-ord sets, maxis, anarkalis"
                  aria-label="Search products" className="min-w-0 flex-1 bg-transparent font-display text-2xl outline-none placeholder:text-muted/50 md:text-4xl" />
                <button type="button" onClick={onClose} aria-label="Close search"><Svg d={Icon.close} className="h-6 w-6" /></button>
              </form>
              <div className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
                {results.map((r, i) => (
                  <motion.div key={r.slug} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                    <Link href={`/product/${r.slug}`} onClick={onClose} className="group flex items-center gap-4 border-b border-line py-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={r.image} alt="" className="h-16 w-12 object-cover" />
                      <div className="flex-1"><p className="font-medium group-hover:text-pink-deep">{r.name}</p><p className="text-sm text-muted">{inr(r.price)}</p></div>
                    </Link>
                  </motion.div>
                ))}
              </div>
              {q.trim().length >= 2 && !results.length && <p className="mt-6 text-muted">No exact matches. Press Enter to search.</p>}
              {q.trim().length < 2 && (
                <div className="mt-6 flex flex-wrap items-center gap-2 text-sm">
                  <span className="mr-2 text-muted">Popular:</span>
                  {['Royale Set', 'Anarkali', 'Co-ord', 'A-Line'].map((s) => <button key={s} type="button" className="chip" onClick={() => setQ(s)}>{s}</button>)}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
