'use client';
import Link from 'next/link';
import { motion, type Variants } from 'framer-motion';
import { Periwinkle } from '../illustrations/Botanicals';

type Cat = { name: string; slug: string; image: string; description: string; count: number };

const rise: Variants = {
  hidden: (i: number) => ({ opacity: 0, y: 60, rotate: i % 2 ? 3 : -3 }),
  show: (i: number) => ({ opacity: 1, y: 0, rotate: 0, transition: { delay: (i % 4) * 0.1, duration: 0.8, ease: [0.2, 0.7, 0.2, 1] } }),
};
const frame = 'M4 396 V150 C4 62 70 4 150 4 C230 4 296 62 296 150 V396';

/**
 * Arch cards for each collection. They tilt into place on scroll, a gold arch draws around each one,
 * and on hover the card lifts while a periwinkle blooms at its crown.
 * Swipeable row on phones, grid from tablet up.
 */
export function CategoryRail({ categories }: { categories: Cat[] }) {
  const total = categories.reduce((s, c) => s + c.count, 0);
  const item = 'w-[68vw] max-w-[280px] shrink-0 snap-start md:w-auto md:max-w-none';
  return (
    <div className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 pt-6 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-x-7 md:gap-y-12 md:overflow-visible md:px-0 lg:grid-cols-4">
      {categories.map((c, i) => (
        <motion.div key={c.slug} custom={i} variants={rise} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }} className={item}>
          <Link href={`/shop?category=${c.slug}`} className="group block">
            <motion.div className="relative" initial="rest" animate="rest" whileHover="hover" whileFocus="hover"
              variants={{ rest: { y: 0 }, hover: { y: -10 } }} transition={{ type: 'spring', stiffness: 240, damping: 18 }}>
              <div className="arch relative aspect-[3/4] overflow-hidden bg-sandal">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-[900ms] ease-out group-hover:scale-110" />
              </div>
              {/* gold arch that draws itself around the card */}
              <svg viewBox="0 0 300 400" preserveAspectRatio="none" className="pointer-events-none absolute -inset-2 h-[calc(100%+1rem)] w-[calc(100%+1rem)] overflow-visible" aria-hidden>
                <motion.path d={frame} fill="none" stroke="#D9A43A" strokeWidth="1.5" vectorEffect="non-scaling-stroke"
                  initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 + (i % 4) * 0.1, duration: 1.4, ease: 'easeInOut' }} />
              </svg>
              <motion.span className="absolute left-1/2 top-0 -ml-[26px] -mt-8 block" aria-hidden
                variants={{ rest: { scale: 0, rotate: -140 }, hover: { scale: 1, rotate: 0 } }} transition={{ type: 'spring', stiffness: 180, damping: 13 }}>
                <Periwinkle size={52} still />
              </motion.span>
            </motion.div>
            <div className="mt-2 flex items-center justify-between gap-3 border border-line bg-paper px-4 py-3.5 transition-colors duration-300 group-hover:border-green group-hover:bg-green group-hover:text-ivory">
              <div>
                <p className="font-display text-[1.45rem] leading-tight">{c.name}</p>
                <p className="text-xs text-muted transition-colors group-hover:text-ivory/70">{c.count} {c.count === 1 ? 'style' : 'styles'}</p>
              </div>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line transition duration-500 group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-ink" aria-hidden>↗</span>
            </div>
          </Link>
        </motion.div>
      ))}

      {/* closes the grid: everything in one place */}
      <motion.div custom={categories.length} variants={rise} initial="hidden" whileInView="show" viewport={{ once: true }} className={item}>
        <Link href="/shop" className="group flex h-full min-h-[20rem] flex-col items-center justify-center border border-line bg-green p-8 text-center text-ivory transition hover:bg-ink">
          <Periwinkle size={96} />
          <p className="mt-6 font-display text-3xl">Shop all</p>
          <p className="mt-1 text-sm text-ivory/70">{total} styles in the boutique</p>
          <span className="btn btn-gold btn-sm mt-6">Browse <span className="arrow" aria-hidden>→</span></span>
        </Link>
      </motion.div>
    </div>
  );
}
