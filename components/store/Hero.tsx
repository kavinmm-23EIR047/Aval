'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import type { Look } from '../illustrations/Figures';
import { ChatScene } from '../illustrations/ChatScene';
import { BowFlourish, BurstTicks, FallingPetals, SparkleStar, Thoranam } from '../illustrations/Botanicals';
import { inr } from '@/lib/format';

export type HeroLook = { look: Look; name: string; slug: string; from: number };
const EASE = [0.2, 0.7, 0.2, 1] as const;

export function Hero({ title, subtitle, looks, lines }: { title: string; subtitle: string; looks: HeroLook[]; lines: string[] }) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      {/* subtle warm background dots fading softly downward — clean and airy */}
      <div className="kolam-dots pointer-events-none absolute inset-x-0 top-0 h-1/2 opacity-35 [mask-image:linear-gradient(black,transparent)]" />
      <Thoranam className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-10 w-full md:h-12" />
      <FallingPetals count={10} />

      <div className="container-x relative pb-10 pt-12 md:pb-14 md:pt-14">
        {/* headline with signature script + berry serif theme */}
        <div className="relative mx-auto max-w-4xl text-center">
          <SparkleStar size={16} className="pointer-events-none absolute left-[8%] top-6 hidden opacity-80 sm:block" />
          <SparkleStar size={13} className="pointer-events-none absolute right-[10%] top-12 hidden opacity-80 sm:block" />

          <motion.div
            className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
          >
            <span className="font-tamil text-base text-gold-deep md:text-lg">
              அவள் <span className="font-sans text-xs text-muted md:text-sm">means “her” in Tamil</span>
            </span>
            <span className="text-line" aria-hidden>·</span>
            <span className="relative inline-flex items-baseline gap-1.5 pr-4">
              <span className="font-script text-[1.85rem] leading-none text-berry md:text-[2.15rem]">New</span>
              <span className="font-display text-lg font-medium text-berry md:text-xl">Collections</span>
              <BurstTicks className="pointer-events-none -right-1 -top-1.5 absolute h-4 w-4" />
            </span>
          </motion.div>

          <h1 className="mt-2 font-display text-[clamp(2rem,3.5vw,3.4rem)] font-medium leading-[1.08] text-green" aria-label={title}>
            {title.split(' ').map((w, i) => (
              <span key={i} aria-hidden>
                <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                  <motion.span className="inline-block" initial={{ y: '115%' }} animate={{ y: 0 }} transition={{ delay: 0.12 + i * 0.055, duration: 0.75, ease: EASE }}>{w}</motion.span>
                </span>{' '}
              </span>
            ))}
          </h1>

          <motion.div initial={{ opacity: 0, scaleX: 0.7 }} animate={{ opacity: 1, scaleX: 1 }} transition={{ delay: 0.55, duration: 0.7 }}>
            <BowFlourish className="mx-auto mt-2.5 h-6 w-56 opacity-90 sm:w-64" />
          </motion.div>

          <motion.p className="t-lead mx-auto mt-2 max-w-2xl text-[0.95rem] md:text-[1.05rem]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.75 }}>
            {subtitle}
          </motion.p>

          <motion.div className="mt-5 flex flex-wrap items-center justify-center gap-3" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }}>
            <Link href="/shop" className="btn">Shop the collection <span className="arrow" aria-hidden>→</span></Link>
            <Link href="/about" className="btn btn-ghost">Our story</Link>
          </motion.div>
        </div>

        {/* four friends conversing together in one clean boutique environment */}
        <div className="mx-auto mt-5 w-full max-w-[1200px] md:mt-6">
          <ChatScene lines={lines} />
        </div>

        {/* shop what they're wearing */}
        <div className="mx-auto mt-4 grid max-w-[1200px] grid-cols-2 border-l border-t border-line lg:grid-cols-4">
          {looks.map((l, i) => (
            <motion.div key={l.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07, duration: 0.65, ease: EASE }}>
              <Link href={`/shop?category=${l.slug}`} className="group flex h-full items-center justify-between gap-2 border-b border-r border-line bg-paper px-3.5 py-3 transition-colors duration-300 hover:bg-green hover:text-ivory sm:px-4 sm:py-3.5">
                <div className="min-w-0">
                  <p className="truncate font-display text-[1.2rem] leading-tight sm:text-[1.35rem]">{l.name}</p>
                  <p className="text-xs text-muted group-hover:text-ivory/70">from {inr(l.from)}</p>
                </div>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line transition duration-500 group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-ink sm:h-9 sm:w-9" aria-hidden>↗</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
