'use client';
import { motion } from 'framer-motion';
import type { Look } from '../illustrations/Figures';
import { ChatScene } from '../illustrations/ChatScene';
import { BigBloom, Magnetic, TiltCard } from '../landing/Motion';
import { BowFlourish, SparkleStar, Thoranam } from '../illustrations/Botanicals';

export type HeroLook = { look: Look; name: string; slug: string; from: number };
const EASE = [0.2, 0.7, 0.2, 1] as const;

const PERSONA: Record<Look, { who: string; tamil: string }> = {
  saree: { who: 'Meenakshi', tamil: 'பட்டு' },
  kurta: { who: 'Divya', tamil: 'பருத்தி' },
  lehenga: { who: 'Priya', tamil: 'திருமணம்' },
  anarkali: { who: 'Nila', tamil: 'விழா' },
};

/** Headline split over two lines at “and”; falls back to a single line. */
function MixedTitle({ title }: { title: string }) {
  const m = title.match(/^(.*?)\s+(?:and|&)\s+(.*)$/i);
  const rise = (delay: number) => ({ initial: { y: '110%' }, animate: { y: 0 }, transition: { delay, duration: 0.85, ease: EASE } });
  if (!m) {
    return (
      <h1 className="font-display text-[clamp(2.15rem,4.4vw,4.6rem)] font-medium leading-[1.02] text-green">
        <span className="block overflow-hidden pb-[0.06em]"><motion.span className="block" {...rise(0.15)}>{title}</motion.span></span>
      </h1>
    );
  }
  return (
    <h1 className="font-display text-[clamp(2.15rem,4.4vw,4.6rem)] font-medium leading-[1.02] text-green" aria-label={title}>
      <span className="block overflow-hidden pb-[0.06em]" aria-hidden><motion.span className="block" {...rise(0.15)}>{m[1]}</motion.span></span>
      <span className="block overflow-hidden pb-[0.06em]" aria-hidden>
        <motion.span className="block" {...rise(0.28)}>
          <span>and </span>
          <span>{m[2]}</span>
        </motion.span>
      </span>
    </h1>
  );
}

export function Hero({ title, subtitle, looks, lines }: { title: string; subtitle: string; looks: HeroLook[]; lines: string[] }) {
  return (
    <>
      {/* ── part 1: headline + live conversation ── */}
      <section className="isolate relative overflow-hidden">
        <BigBloom size={380} depth={0.8} className="-left-40 top-40 opacity-60" />
        <Thoranam className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-10 w-full md:h-12" />
        <div className="kolam-dots pointer-events-none absolute inset-y-0 left-0 w-1/2 opacity-30 [mask-image:linear-gradient(90deg,black,transparent)]" />

        <div className="container-x relative grid items-center gap-10 pb-10 pt-12 md:pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-16 lg:pt-20">
          <div className="relative lg:col-span-5">
            <SparkleStar size={14} className="pointer-events-none absolute -left-2 -top-6 hidden opacity-80 lg:block" />
            <motion.div className="flex items-end gap-3" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <span className="font-tamil text-[2.2rem] font-semibold leading-none text-gold md:text-[3.2rem]">அவள்</span>
              <span className="kicker pb-1.5 text-berry">the essence of her</span>
            </motion.div>
            <div className="mt-5 h-px w-24 bg-gold" />

            <div className="mt-6"><MixedTitle title={title} /></div>

            <motion.p className="mt-6 max-w-[34rem] text-[1.02rem] leading-[1.75] text-muted" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.8 }}>
              {subtitle}
            </motion.p>

            <motion.div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }}>
              <Magnetic><a href="#collections" className="btn">Explore collections <span className="arrow" aria-hidden>→</span></a></Magnetic>
              <a href="#visit" className="link-line text-[15px]">Visit the boutique</a>
            </motion.div>

            <motion.dl className="mt-10 grid max-w-md grid-cols-3 border-t border-line pt-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
              {[['7', 'collections'], ['Tamil', 'craft'], ['Coimbatore', 'our home']].map(([n, l], i) => (
                <div key={l} className={i ? 'border-l border-line pl-4' : 'pr-4'}>
                  <dt className="truncate font-display text-[1.15rem] text-green sm:text-2xl">{n}</dt>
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
      <section className="isolate relative overflow-hidden border-y border-line bg-sandal/45">
        <BigBloom size={520} depth={1.2} className="-right-56 -top-32 opacity-70" />
        <div className="container-x relative py-12 md:py-20">
          <div className="grid gap-5 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="kicker text-berry">four of her</p>
              <h2 className="mt-2 font-display text-[clamp(2rem,3.4vw,3.2rem)] leading-[1.05] text-green">
                One boutique. Every kind of her.
              </h2>
              <BowFlourish className="mt-3 h-5 w-48 opacity-90" />
            </div>
            <p className="max-w-md text-[0.98rem] leading-relaxed text-muted md:col-span-5 md:justify-self-end">
              Silk for the big day. Cotton for every day. Something to twirl in at the festival. Find yours.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:mt-10 lg:grid-cols-4 lg:gap-6">
            {looks.map((l, i) => {
              const p = PERSONA[l.look];
              return (
                <motion.article key={l.slug} className="min-w-0"
                  initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: i * 0.1, duration: 0.8, ease: EASE }}>
                  <TiltCard className="h-full">
                    <a href={`#collection-${l.slug}`} className="group flex h-full flex-col border border-line bg-paper transition-colors duration-300 hover:border-green">
                      <div className="relative px-2.5 pt-2.5 sm:px-4 sm:pt-4">
                        <div className="arch relative aspect-[3/4] overflow-hidden bg-sandal">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={`/assets/illustrations/look-${l.look}.jpg`} alt={`Illustration of ${p.who} in a ${l.look}`} loading="lazy"
                            className="h-full w-full object-cover transition duration-[1.1s] ease-out group-hover:scale-[1.06]" />
                        </div>
                        <span className="absolute right-4 top-4 hidden h-11 w-11 place-items-center rounded-full bg-paper/95 font-tamil text-[0.62rem] leading-tight text-gold-deep shadow-sm sm:grid sm:right-6 sm:top-6">{p.tamil}</span>
                      </div>
                      <div className="flex flex-1 flex-col px-3 pb-3 pt-3 sm:px-5 sm:pb-5 sm:pt-4">
                        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2">
                          <p className="text-[1.05rem] font-semibold tracking-[-0.01em] text-berry sm:text-[1.2rem]">{p.who}</p>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-deep sm:text-[11px]">{l.name}</p>
                        </div>
                        {lines[i] && <p className="mt-2 hidden flex-1 text-[0.98rem] leading-snug text-ink/80 sm:block sm:mt-3">“{lines[i]}”</p>}
                        <div className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-2.5 sm:mt-4 sm:pt-3">
                          <p className="text-xs font-medium text-green sm:text-sm">See collection</p>
                          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line text-xs transition sm:h-9 sm:w-9 sm:text-base duration-500 group-hover:rotate-45 group-hover:border-green group-hover:bg-green group-hover:text-ivory" aria-hidden>↗</span>
                        </div>
                      </div>
                    </a>
                  </TiltCard>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
