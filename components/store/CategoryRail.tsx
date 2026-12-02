'use client';
import Link from 'next/link';
import { AnimatePresence, motion, type PanInfo } from 'framer-motion';
import { useEffect, useState } from 'react';

type Cat = { name: string; slug: string; image: string; description: string; count: number };

const archFrame = 'M4 334 V140 C4 58 68 4 150 4 C232 4 296 58 296 140 V334';

function CategoryCard({ c, i }: { c: Cat; i: number }) {
  return (
    <Link href={`/shop?category=${c.slug}`} className="group flex h-full flex-col">
      <motion.div
        className="relative"
        initial="rest"
        animate="rest"
        whileHover="hover"
        whileFocus="hover"
        variants={{ rest: { y: 0 }, hover: { y: -6 } }}
        transition={{ type: 'spring', stiffness: 250, damping: 20 }}
      >
        <div className="arch relative aspect-[4/4.5] overflow-hidden bg-sandal">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={c.image}
            alt={c.name}
            loading="lazy"
            className="h-full w-full object-cover object-center transition duration-[900ms] ease-out group-hover:scale-105"
          />
        </div>
        {/* Goldenrod arch outline sized cleanly to 4:4.5 */}
        <svg
          viewBox="0 0 300 338"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -inset-1.5 h-[calc(100%+0.75rem)] w-[calc(100%+0.75rem)] overflow-visible"
          aria-hidden
        >
          <motion.path
            d={archFrame}
            fill="none"
            stroke="#E6B95C"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 + (i % 4) * 0.07, duration: 1.1, ease: 'easeInOut' }}
          />
        </svg>
        <motion.span
          aria-hidden
          variants={{ rest: { scale: 0, opacity: 0 }, hover: { scale: 1, opacity: 1 } }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          className="absolute left-1/2 top-0 -ml-1.5 -mt-1.5 block h-3 w-3 rotate-45 border border-gold bg-pink"
        />
      </motion.div>
      <div className="mt-1.5 flex flex-1 items-center justify-between gap-2 border border-line bg-paper px-3 py-2.5 transition-colors duration-300 group-hover:border-gold group-hover:bg-sandal group-hover:text-ink">
        <div className="min-w-0">
          <p className="truncate font-display text-[1.1rem] leading-tight sm:text-[1.2rem]">{c.name}</p>
          <p className="text-[11px] text-muted transition-colors group-hover:text-vanilla/70">
            {c.count} {c.count === 1 ? 'style' : 'styles'}
          </p>
        </div>
        <span
          className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line text-xs transition duration-500 group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-ink"
          aria-hidden
        >
          ↗
        </span>
      </div>
    </Link>
  );
}

function ShopAllCard({ total }: { total: number }) {
  return (
    <Link
      href="/shop"
      className="group relative flex h-full flex-col items-center justify-center overflow-hidden border border-gold/70 bg-sandal p-4 text-center text-ink transition hover:bg-gold/35 sm:p-5"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        className="grid h-14 w-14 place-items-center rounded-full border border-dashed border-gold-deep/60"
        aria-hidden
      >
        <span className="h-2.5 w-2.5 rotate-45 bg-pink" />
      </motion.div>
      <p className="mt-4 text-xl font-semibold sm:text-2xl">Shop all</p>
      <p className="mt-1 text-xs text-muted">{total} styles</p>
      <span className="btn btn-gold btn-sm mt-4">
        Browse <span className="arrow" aria-hidden>→</span>
      </span>
    </Link>
  );
}

/**
 * Compact collection cards:
 * - Mobile (<768px): 2 cards per slide with pagination controls, swipe & auto-slide.
 * - Tablet (768–1023px): 3 cards per slide with pagination controls, swipe & auto-slide.
 * - Desktop (1024px+): clean compact 4-column grid.
 */
export function CategoryRail({ categories }: { categories: Cat[] }) {
  const total = categories.reduce((s, c) => s + c.count, 0);
  const items: Array<{ type: 'cat'; cat: Cat; index: number } | { type: 'all' }> = [
    ...categories.map((cat, index) => ({ type: 'cat' as const, cat, index })),
    { type: 'all' as const },
  ];

  const [perPage, setPerPage] = useState<2 | 3>(2);
  const [page, setPage] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const sync = () => setPerPage(mq.matches ? 3 : 2);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const totalPages = Math.max(1, Math.ceil(items.length / perPage));

  useEffect(() => {
    setPage((p) => (p >= totalPages ? 0 : p));
  }, [totalPages]);

  useEffect(() => {
    if (paused || totalPages <= 1) return;
    const t = setTimeout(() => {
      setDir(1);
      setPage((p) => (p + 1) % totalPages);
    }, 4000);
    return () => clearTimeout(t);
  }, [page, paused, totalPages]);

  const go = (next: number) => {
    const target = ((next % totalPages) + totalPages) % totalPages;
    setDir(next > page || (page === totalPages - 1 && target === 0) ? 1 : -1);
    setPage(target);
  };

  const onDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -45) go(page + 1);
    else if (info.offset.x > 45) go(page - 1);
  };

  const start = Math.min(page * perPage, Math.max(0, items.length - perPage));
  const visible = items.slice(start, start + perPage);

  return (
    <>
      <div
        className="pt-3 lg:hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
      >
        <div className="overflow-hidden pt-4">
          <AnimatePresence mode="wait" initial={false} custom={dir}>
            <motion.div
              key={`${perPage}-${page}`}
              custom={dir}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.14}
              onDragEnd={onDragEnd}
              initial={{ opacity: 0, x: dir * 32 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -dir * 32 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="grid cursor-grab grid-cols-2 gap-3.5 active:cursor-grabbing md:grid-cols-3 md:gap-4"
            >
              {visible.map((it) =>
                it.type === 'cat' ? (
                  <CategoryCard key={it.cat.slug} c={it.cat} i={it.index} />
                ) : (
                  <ShopAllCard key="shop-all" total={total} />
                )
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {totalPages > 1 && (
          <div className="mt-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => go(page - 1)}
                aria-label="Previous collections"
                className="grid h-9 w-9 place-items-center rounded-full border border-line bg-paper text-sm transition hover:border-ink hover:bg-ink hover:text-vanilla"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => go(page + 1)}
                aria-label="Next collections"
                className="grid h-9 w-9 place-items-center rounded-full border border-line bg-paper text-sm transition hover:border-ink hover:bg-ink hover:text-vanilla"
              >
                →
              </button>
            </div>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Collection pages">
              {Array.from({ length: totalPages }).map((_, i) => {
                const active = i === page;
                return (
                  <button
                    key={i}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Collection page ${i + 1}`}
                    onClick={() => go(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      active ? 'w-6 bg-gold-deep' : 'w-2 bg-line hover:bg-gold'
                    }`}
                  />
                );
              })}
            </div>

            <span className="text-xs font-medium tabular-nums text-muted">
              {page + 1} / {totalPages}
            </span>
          </div>
        )}
      </div>

      <div className="mx-auto hidden max-w-[1160px] pt-4 lg:grid lg:grid-cols-5 lg:gap-4">
        {items.map((it) =>
          it.type === 'cat' ? (
            <CategoryCard key={it.cat.slug} c={it.cat} i={it.index} />
          ) : (
            <ShopAllCard key="shop-all" total={total} />
          )
        )}
      </div>
    </>
  );
}
