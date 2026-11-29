'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import type { Look } from '../illustrations/Figures';
import { ChatScene } from '../illustrations/ChatScene';
import { BowFlourish, SparkleStar, Thoranam } from '../illustrations/Botanicals';
import { inr } from '@/lib/format';

export type HeroLook = { look: Look; name: string; slug: string; from: number };
const EASE = [0.2, 0.7, 0.2, 1] as const;

const PERSONA: Record<Look, { who: string; tamil: string }> = {
  saree: { who: 'Meenakshi', tamil: 'பட்டு' },
  kurta: { who: 'Divya', tamil: 'பருத்தி' },
  lehenga: { who: 'Priya', tamil: 'திருமணம்' },
  anarkali: { who: 'Nila', tamil: 'விழா' },
};

/** Headline with a type mix: roman serif, a script “and”, then italic. Falls back to one line style. */
function MixedTitle({ title }: { title: string }) {
  const m = title.match(/^(.*?)\s+(?:and|&)\s+(.*)$/i);
  const rise = (delay: number) => ({ initial: { y: '110%' }, animate: { y: 0 }, transition: { delay, duration: 0.85, ease: EASE } });
  if (!m) {
    return (
      <h1 className="font-display text-[clamp(2.4rem,4.4vw,4.6rem)] font-medium leading-[1.02] text-green">
        <span className="block overflow-hidden pb-[0.06em]"><motion.span className="block" {...rise(0.15)}>{title}</motion.span></span>
      </h1>
    );
  }
  return (
    <h1 className="font-display text-[clamp(2.4rem,4.4vw,4.6rem)] font-medium leading-[1.02] text-green" aria-label={title}>
      <span className="block overflow-hidden pb-[0.06em]" aria-hidden><motion.span className="block" {...rise(0.15)}>{m[1]}</motion.span></span>
      <span className="block overflow-hidden pb-[0.06em]" aria-hidden>
        <motion.span className="block" {...rise(0.28)}>
          <span className="mr-[0.18em] font-script text-[1.12em] font-normal leading-none text-berry">and</span>
          <span className="italic">{m[2]}</span>
        </motion.span>
      </span>
    </h1>
  );
}

export function Hero({ title, subtitle, looks, lines }: { title: string; subtitle: string; looks: HeroLook[]; lines: string[] }) {
  return (
    <>
      {/* ── part 1: headline + live conversation ── */}
      <section className="relative overflow-hidden">
        <Thoranam className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-10 w-full md:h-12" />
        <div className="kolam-dots pointer-events-none absolute inset-y-0 left-0 w-1/2 opacity-30 [mask-image:linear-gradient(90deg,black,transparent)]" />

        <div className="container-x relative grid items-center gap-10 pb-12 pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-16 lg:pt-20">
          <div className="relative lg:col-span-5">
            <SparkleStar size={14} className="pointer-events-none absolute -left-2 -top-6 hidden opacity-80 lg:block" />
            <motion.div className="flex items-end gap-3" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <span className="font-tamil text-[2.6rem] font-semibold leading-none text-gold md:text-[3.2rem]">அவள்</span>
              <span className="pb-1.5 font-script text-[1.7rem] leading-none text-berry md:text-[2rem]">the essence of her</span>
            </motion.div>
            <div className="mt-5 h-px w-24 bg-gold" />

            <div className="mt-6"><MixedTitle title={title} /></div>

            <motion.p className="mt-6 max-w-[34rem] text-[1.02rem] leading-[1.75] text-muted" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.8 }}>
              {subtitle}
            </motion.p>

            <motion.div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }}>
              <Link href="/shop" className="btn">Shop the collection <span className="arrow" aria-hidden>→</span></Link>
              <Link href="/about" className="link-line text-[15px]">Read our story</Link>
            </motion.div>

            <motion.dl className="mt-10 grid max-w-md grid-cols-3 border-t border-line pt-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
              {[['7', 'collections'], ['₹1,999+', 'free shipping'], ['COD', 'across India']].map(([n, l], i) => (
                <div key={l} className={i ? 'border-l border-line pl-4' : 'pr-4'}>
                  <dt className="font-display text-2xl text-green">{n}</dt>
                  <dd className="mt-0.5 text-xs text-muted">{l}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          <motion.div className="relative lg:col-span-7" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 1, ease: EASE }}>
            <ChatScene lines={lines} />
          </motion.div>
        </div>
      </section>

      {/* ── part 2: meet the four of her ── */}
      <section className="border-y border-line bg-sandal/45">
        <div className="container-x py-14 md:py-20">
          <div className="grid gap-5 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="font-script text-3xl leading-none text-berry">four of her</p>
              <h2 className="mt-2 font-display text-[clamp(2rem,3.4vw,3.2rem)] leading-[1.05] text-green">
                One boutique, <span className="italic">every kind of her</span>
              </h2>
              <BowFlourish className="mt-3 h-5 w-48 opacity-90" />
            </div>
            <p className="max-w-md text-[0.98rem] leading-relaxed text-muted md:col-span-5 md:justify-self-end">
              Silk for the ceremony, cotton for every day, gold-work for the wedding and a twirl for the festival. Pick her style.
            </p>
          </div>

          <div className="-mx-5 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:-mx-10 md:px-10 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0">
            {looks.map((l, i) => {
              const p = PERSONA[l.look];
              return (
                <motion.article key={l.slug} className="w-[72vw] max-w-[300px] shrink-0 snap-start lg:w-auto lg:max-w-none"
                  initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: i * 0.1, duration: 0.8, ease: EASE }}>
                  <Link href={`/shop?category=${l.slug}`} className="group flex h-full flex-col border border-line bg-paper transition-colors duration-300 hover:border-green">
                    <div className="relative px-4 pt-4">
                      <div className="arch relative aspect-[3/4] overflow-hidden bg-sandal">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`/assets/illustrations/look-${l.look}.jpg`} alt={`Illustration of ${p.who} in a ${l.look}`} loading="lazy"
                          className="h-full w-full object-cover transition duration-[1.1s] ease-out group-hover:scale-[1.06]" />
                      </div>
                      <span className="absolute right-6 top-6 grid h-11 w-11 place-items-center rounded-full bg-paper/95 font-tamil text-[0.62rem] leading-tight text-gold-deep shadow-sm">{p.tamil}</span>
                    </div>
                    <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="font-script text-[1.9rem] leading-none text-berry">{p.who}</p>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-deep">{l.name}</p>
                      </div>
                      {lines[i] && <p className="mt-3 flex-1 font-display text-[1.05rem] italic leading-snug text-ink/85">“{lines[i]}”</p>}
                      <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
                        <p className="text-sm text-muted">from <span className="font-semibold text-ink">{inr(l.from)}</span></p>
                        <span className="grid h-9 w-9 place-items-center rounded-full border border-line transition duration-500 group-hover:rotate-45 group-hover:border-green group-hover:bg-green group-hover:text-ivory" aria-hidden>↗</span>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
