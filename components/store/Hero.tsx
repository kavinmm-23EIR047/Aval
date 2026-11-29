'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import type { Look } from '../illustrations/Figures';
import { ChatScene } from '../illustrations/ChatScene';
import { FallingPetals, KolamMandala, Thoranam } from '../illustrations/Botanicals';
import { inr } from '@/lib/format';

export type HeroLook = { look: Look; name: string; slug: string; from: number };
const EASE = [0.2, 0.7, 0.2, 1] as const;

export function Hero({ title, subtitle, looks, lines }: { title: string; subtitle: string; looks: HeroLook[]; lines: string[] }) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="kolam-dots pointer-events-none absolute inset-x-0 top-0 h-1/2 opacity-50 [mask-image:linear-gradient(black,transparent)]" />
      <div className="pointer-events-none absolute -left-32 -top-24 h-[26rem] w-[26rem] opacity-[.18]"><KolamMandala className="h-full w-full" /></div>
      <div className="pointer-events-none absolute -right-32 -top-24 h-[26rem] w-[26rem] opacity-[.18]"><KolamMandala className="h-full w-full" /></div>
      <Thoranam className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-10 w-full md:h-14" />
      <FallingPetals count={14} />

      <div className="container-x relative pb-10 pt-14 md:pb-14 md:pt-16">
        {/* headline */}
        <div className="mx-auto max-w-6xl text-center">
          <motion.p className="font-tamil text-lg text-gold-deep" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            அவள் <span className="font-sans text-sm text-muted">means “her” in Tamil</span>
          </motion.p>
          <h1 className="mt-2 font-display text-[clamp(2.1rem,3.4vw,3.5rem)] font-medium leading-[1.08] text-green" aria-label={title}>
            {title.split(' ').map((w, i) => (
              <span key={i} aria-hidden>
                <span className="inline-block overflow-hidden pb-[0.1em] align-bottom">
                  <motion.span className="inline-block" initial={{ y: '115%' }} animate={{ y: 0 }} transition={{ delay: 0.15 + i * 0.06, duration: 0.8, ease: EASE }}>{w}</motion.span>
                </span>{' '}
              </span>
            ))}
          </h1>
          <motion.p className="t-lead mx-auto mt-2 max-w-3xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.8 }}>
            {subtitle}
          </motion.p>
          <motion.div className="mt-4 flex flex-wrap items-center justify-center gap-3" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.95 }}>
            <Link href="/shop" className="btn">Shop the collection <span className="arrow" aria-hidden>→</span></Link>
            <Link href="/about" className="btn btn-ghost">Our story</Link>
          </motion.div>
        </div>

        {/* four friends chatting about the boutique */}
        <div className="mx-auto mt-2 max-w-[min(1240px,max(760px,calc((100svh-24rem)*2.3)))]">
          <ChatScene lines={lines} />
        </div>

        {/* shop what they're wearing */}
        <div className="mx-auto grid max-w-[1240px] grid-cols-2 border-l border-t border-line lg:grid-cols-4">
          {looks.map((l, i) => (
            <motion.div key={l.slug} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.7, ease: EASE }}>
              <Link href={`/shop?category=${l.slug}`} className="group flex h-full items-center justify-between gap-3 border-b border-r border-line bg-paper px-4 py-3.5 transition-colors duration-300 hover:bg-green hover:text-ivory">
                <div>
                  <p className="font-display text-[1.35rem] leading-tight">{l.name}</p>
                  <p className="text-xs text-muted group-hover:text-ivory/70">from {inr(l.from)}</p>
                </div>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line transition duration-500 group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-ink" aria-hidden>↗</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
