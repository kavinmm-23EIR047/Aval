'use client';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { inr } from '@/lib/format';
import type { Look } from './Figures';

type ShowcaseItem = {
  look: Look;
  label: string;
  slug: string;
  img: string;
  note: string;
  from?: number;
};

const SHOWCASE: ShowcaseItem[] = [
  { look: 'saree', label: 'Threefold Grace', slug: 'threefold-grace', img: '/images/catalog/cat-threefold-grace.jpeg', note: 'Breathable three-piece cotton sets for everyday elegance.' },
  { look: 'kurta', label: 'Cool Set', slug: 'cool-set', img: '/images/catalog/cat-cool-set.jpeg', note: 'Relaxed co-ord sets tailored in soft cotton.' },
  { look: 'anarkali', label: 'Flowy Anarkali', slug: 'flowy-anarkali', img: '/images/catalog/cat-flowy-anarkali.jpeg', note: 'Flared festive silhouettes made to move with ease.' },
  { look: 'lehenga', label: 'Fashion Flow Fits', slug: 'fashion-flow-fits', img: '/images/catalog/cat-fashion-flow-fits.jpeg', note: 'Light, breezy maxi dresses for every day.' },
];

const ARCH_PATH = 'M6 514 V210 C6 96 96 6 210 6 C324 6 414 96 414 210 V514';

/**
 * Animated editorial lookbook showcase for the hero with real collection photography,
 * drawing arch frame, crossfade transitions, and interactive collection tabs.
 */
export function ChatScene({
  looks = [],
}: {
  lines?: string[];
  looks?: { look: Look; name: string; slug: string; from: number }[];
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const items = SHOWCASE.map((item) => {
    const live = looks.find((l) => l.slug === item.slug);
    return { ...item, label: live?.name || item.label, from: live?.from };
  });

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setActiveIdx((s) => (s + 1) % items.length), 4200);
    return () => clearTimeout(t);
  }, [activeIdx, paused, items.length]);

  const current = items[activeIdx];

  return (
    <div
      className="relative mx-auto w-full max-w-[560px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.2, 0.7, 0.2, 1] }}
        className="relative overflow-hidden rounded-t-[999px] border border-line bg-paper p-3 shadow-[0_24px_60px_-34px_rgba(38,28,34,0.22)] sm:p-4"
      >
        <div className="arch relative aspect-[4/4.6] overflow-hidden bg-sandal">
          <AnimatePresence mode="wait">
            <motion.img
              key={current.slug}
              src={current.img}
              alt={current.label}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: [0.2, 0.7, 0.2, 1] }}
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </AnimatePresence>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-ink/85 via-ink/35 to-transparent" />

          <svg
            viewBox="0 0 420 520"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)] overflow-visible"
            aria-hidden
          >
            <motion.path
              d={ARCH_PATH}
              fill="none"
              stroke="#E6B95C"
              strokeWidth="1.25"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.8 }}
              transition={{ duration: 1.4, ease: [0.2, 0.7, 0.2, 1] }}
            />
          </svg>

          <div className="absolute inset-x-0 bottom-0 z-10 p-6 text-vanilla sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
                className="flex flex-wrap items-end justify-between gap-4"
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                    0{activeIdx + 1} / 0{items.length}
                  </p>
                  <h2 className="mt-1 text-2xl font-medium tracking-tight sm:text-3xl">{current.label}</h2>
                  <p className="mt-1 max-w-xs text-xs text-vanilla/80 sm:text-sm">{current.note}</p>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  {current.from ? (
                    <span className="text-xs text-vanilla/80">
                      From <strong className="font-semibold text-vanilla">{inr(current.from)}</strong>
                    </span>
                  ) : null}
                  <Link
                    href={`/shop?category=${current.slug}`}
                    className="inline-flex items-center gap-1.5 border-b border-gold pb-0.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold transition hover:text-vanilla"
                  >
                    Explore <span aria-hidden>→</span>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-4 h-px w-full overflow-hidden bg-vanilla/20">
              <motion.div
                key={`${activeIdx}-${paused}`}
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: paused ? 0 : 4.2, ease: 'linear' }}
                className="h-full bg-gradient-to-r from-gold to-pink"
              />
            </div>
          </div>
        </div>
      </motion.div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-2" role="tablist" aria-label="Featured collections">
        {items.map((item, i) => {
          const active = activeIdx === i;
          return (
            <button
              key={item.slug}
              type="button"
              role="tab"
              aria-selected={active}
              onMouseEnter={() => setActiveIdx(i)}
              onClick={() => setActiveIdx(i)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                active
                  ? 'border-ink bg-ink text-vanilla'
                  : 'border-line bg-paper text-muted hover:border-gold hover:text-ink'
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${active ? 'bg-gold' : 'bg-pink/60'}`} />
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
