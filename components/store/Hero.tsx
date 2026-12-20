'use client';
import { motion } from 'framer-motion';
import { ChatScene } from '../illustrations/ChatScene';
import { BigBloom, TiltCard } from '../landing/Motion';
import { BowFlourish, Thoranam } from '../illustrations/Botanicals';

export type HeroLook = { slug: string; name: string; src: string; who: string; tamil: string; alt: string };
const EASE = [0.2, 0.7, 0.2, 1] as const;

export function Hero({ title, subtitle, looks, lines, collectionsCount = 6 }: { title: string; subtitle: string; looks: HeroLook[]; lines: string[]; collectionsCount?: number }) {
  return (
    <>
      {/* ── full-screen hero placeholder ── */}
      <section className="relative flex min-h-[calc(100svh-5rem)] flex-col overflow-hidden xl:min-h-[calc(100svh-6rem)]">
        <Thoranam className="pointer-events-none absolute inset-x-0 top-0 z-10 h-10 w-full opacity-90 md:h-12" />
        <div className="container-x relative z-10 flex min-h-0 flex-1 items-center justify-center py-8 pt-12 md:py-10 md:pt-16">
          <div className="relative w-full max-w-[1280px]" style={{ maxWidth: 'min(1280px, calc((100svh - 14rem) * 1.7917))' }}>
            <ChatScene lines={[]} showControls={false} fullScreen />
            <div className="absolute bottom-4 right-4 flex gap-2 md:bottom-5 md:right-5">
              <a href="#collections" aria-label="View collections" className="grid h-9 w-9 place-items-center rounded-full border border-gold/70 bg-paper/90 text-green shadow-sm backdrop-blur transition hover:border-green hover:bg-paper">
                <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M10 3v13M5 11l5 5 5-5" /></svg>
              </a>
              <a href="#visit" aria-label="Visit the boutique" className="grid h-9 w-9 place-items-center rounded-full border border-gold/70 bg-paper/90 text-green shadow-sm backdrop-blur transition hover:border-green hover:bg-paper">
                <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 15 15 5M7 5h8v8" /></svg>
              </a>
            </div>
          </div>
        </div>
        <div className="container-x flex w-full justify-center pb-8 md:pb-12">
          <p className="text-center font-display text-xl text-green md:text-2xl">Online shopping is coming soon</p>
        </div>
      </section>

      {/* ── part 2: meet the collections ── */}
      <section className="isolate relative overflow-hidden border-y border-line bg-sandal/45">
        <BigBloom size={520} depth={1.2} className="-right-56 -top-32 opacity-70" />
        <div className="container-x relative py-12 md:py-20">
          <div className="grid gap-5 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <h2 className="mt-2 font-display text-[clamp(2rem,3.4vw,3.2rem)] leading-[1.05] text-green">
                One boutique. Every kind of her.
              </h2>
              <BowFlourish className="mt-3 h-5 w-48 opacity-90" />
            </div>
            <p className="max-w-md text-[0.98rem] leading-relaxed text-muted md:col-span-5 md:justify-self-end">
              Cotton sarees for every day. Designer sarees for special occasions. Effortless co-ords and salwar sets. Find yours.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:mt-10 lg:grid-cols-4 lg:gap-6">
            {looks.map((l, i) => (
              <motion.article key={l.slug} className="min-w-0"
                initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.1, duration: 0.8, ease: EASE }}>
                <TiltCard className="h-full">
                  <a href={`#collection-${l.slug}`} className="group flex h-full flex-col border border-line bg-paper transition-colors duration-300 hover:border-green">
                    <div className="relative px-2.5 pt-2.5 sm:px-4 sm:pt-4">
                      <div className="arch relative aspect-[3/4] overflow-hidden bg-sandal">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={l.src} alt={l.alt} loading="lazy"
                          className="h-full w-full object-cover transition duration-[1.1s] ease-out group-hover:scale-[1.06]" />
                      </div>
                      <span className="absolute right-4 top-4 hidden h-11 w-11 place-items-center rounded-full bg-paper/95 font-tamil text-[0.62rem] leading-tight text-gold-deep shadow-sm sm:grid sm:right-6 sm:top-6">{l.tamil}</span>
                    </div>
                    <div className="flex flex-1 flex-col px-3 pb-3 pt-3 sm:px-5 sm:pb-5 sm:pt-4">
                      <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2">
                        <p className="text-[1.05rem] font-semibold tracking-[-0.01em] text-berry sm:text-[1.2rem]">{l.who}</p>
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
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
