'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import type { Look } from '../illustrations/Figures';
import { ChatScene } from '../illustrations/ChatScene';

export type HeroLook = { look: Look; name: string; slug: string; from: number };
const EASE = [0.2, 0.7, 0.2, 1] as const;

export function Hero({ title, subtitle, looks }: { title: string; subtitle: string; looks: HeroLook[]; lines?: string[] }) {
  return (
    <section className="relative overflow-hidden">
      <div className="kolam-dots pointer-events-none absolute inset-y-0 left-0 w-1/2 opacity-35 [mask-image:linear-gradient(90deg,black,transparent)]" />

      <div className="container-x relative grid items-center gap-10 pb-12 pt-10 lg:grid-cols-12 lg:gap-10 lg:pb-16 lg:pt-14">
        <div className="relative lg:col-span-5">
          <motion.p
            className="t-kicker uppercase tracking-[0.18em]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            Cotton Sets &amp; Ethnic Wear
          </motion.p>
          <div className="mt-4 h-0.5 w-20 bg-gold" />

          <h1 className="mt-6 text-[clamp(2.35rem,4.3vw,4.2rem)] font-semibold leading-[1.04] tracking-[-0.025em] text-ink">
            <span className="block overflow-hidden pb-[0.06em]">
              <motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.12, duration: 0.8, ease: EASE }}>
                {title}
              </motion.span>
            </span>
          </h1>

          <motion.p className="mt-6 max-w-[32rem] text-[1.02rem] leading-[1.75] text-muted" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }}>
            {subtitle}
          </motion.p>

          <motion.div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }}>
            <Link href="/shop" className="btn">Shop collection <span className="arrow" aria-hidden>→</span></Link>
            <Link href="/about" className="link-line text-[15px]">About us</Link>
          </motion.div>

          <motion.dl className="mt-10 grid max-w-md grid-cols-3 border-t border-line pt-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
            {[['9', 'Categories'], ['₹1,999+', 'Free shipping'], ['Tiruppur', 'Crafted in TN']].map(([n, l], i) => (
              <div key={l} className={i ? 'border-l border-line pl-4' : 'pr-4'}>
                <dt className="text-xl font-semibold text-ink sm:text-2xl">{n}</dt>
                <dd className="mt-0.5 text-xs text-muted">{l}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div className="relative lg:col-span-7" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.9, ease: EASE }}>
          <ChatScene looks={looks} />
        </motion.div>
      </div>
    </section>
  );
}
