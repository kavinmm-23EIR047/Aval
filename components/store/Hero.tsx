'use client';
import { motion } from 'framer-motion';
import { ChatScene } from '../illustrations/ChatScene';
import { BigBloom, TiltCard } from '../landing/Motion';
import { BowFlourish, Thoranam } from '../illustrations/Botanicals';

export type HeroLook = { slug: string; name: string; src: string; who: string; tamil: string; alt: string };
const EASE = [0.2, 0.7, 0.2, 1] as const;

export function Hero({ title, subtitle, looks, lines, collectionsCount = 6 }: { title: string; subtitle: string; looks: HeroLook[]; lines: string[]; collectionsCount?: number }) {
  void title;
  void subtitle;
  void collectionsCount;

  return (
    <>
      {/* ── full-bleed illustrated boutique banner (clean ivory below on mobile, translucent overlay on desktop) ── */}
      <section className="relative w-full overflow-hidden bg-[#FAF4E6]">
        <Thoranam className="pointer-events-none absolute inset-x-0 top-0 z-40 h-[5.2vw] min-h-[3.25rem] max-h-[5.75rem] w-full opacity-95" />

        {/* Surrounding boutique interior wings (desktop/tablet) */}
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-0 top-12 z-0 hidden w-[34%] max-w-[460px] md:block lg:top-16 [mask-image:linear-gradient(90deg,black_70%,transparent_100%)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/illustrations/hero-wing-left.jpg"
            alt=""
            loading="eager"
            fetchPriority="low"
            decoding="async"
            className="h-full w-full object-contain object-left-bottom select-none"
          />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 right-0 top-12 z-0 hidden w-[34%] max-w-[460px] md:block lg:top-16 [mask-image:linear-gradient(270deg,black_70%,transparent_100%)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/illustrations/hero-wing-right.jpg"
            alt=""
            loading="eager"
            fetchPriority="low"
            decoding="async"
            className="h-full w-full object-contain object-right-bottom select-none"
          />
        </div>

        {/* Center uncropped sofa conversation illustration */}
        <div className="relative z-10 px-0 pt-12 sm:pt-14 md:px-6 md:pb-0 md:pt-14 lg:pt-16">
          <div className="mx-auto w-full md:max-w-[min(920px,calc((100svh-10rem)*1.7917))] lg:translate-x-[7%] xl:translate-x-[6%]">
            <ChatScene lines={lines} showControls={false} seamlessBanner />
          </div>
        </div>

        {/* Desktop-only light translucent scrim (keeps the laptop look untouched) */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 top-16 z-20 hidden md:block bg-[radial-gradient(ellipse_50%_78%_at_12%_88%,rgba(46,30,36,0.34)_0%,rgba(46,30,36,0.14)_45%,transparent_76%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 hidden h-[26%] md:block bg-gradient-to-t from-[#36242A]/24 via-[#36242A]/8 to-transparent"
        />

        {/* Mobile: clean ivory block below illustration · Desktop: floating borderless overlay */}
        <div className="relative z-30 bg-[#FAF4E6] px-5 pb-7 pt-5 text-ink md:pointer-events-none md:absolute md:inset-x-0 md:bottom-0 md:bg-transparent md:px-8 md:pb-5 md:pt-0 md:text-ivory lg:px-10 lg:pb-7">
          <div className="pointer-events-auto w-full">
            <div className="max-w-sm lg:max-w-md">
              <div className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1 text-[11px] font-semibold tracking-[0.04em] text-ink shadow-xs md:border-transparent md:bg-paper/95 md:shadow-sm md:backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-pink" />
                <span>Coimbatore Boutique</span>
              </div>

              <h1 className="mt-2.5 font-[family-name:var(--font-logo)] text-[clamp(1.85rem,2.85vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.015em] text-ink md:mt-3 md:text-ivory md:drop-shadow-[0_2px_10px_rgba(32,20,24,0.38)]">
                Online shopping
                <span className="block text-gold-deep md:text-gold">coming soon</span>
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <a
                  href="#collections"
                  className="inline-flex items-center gap-2 rounded-full bg-pink px-5 py-2.5 text-xs font-semibold tracking-wide text-ivory shadow-sm transition hover:bg-pink-deep sm:text-sm md:shadow-md"
                >
                  <span>Explore collections</span>
                  <span aria-hidden>→</span>
                </a>
                <a
                  href="#visit"
                  className="inline-flex items-center justify-center rounded-full border border-ink/25 bg-paper px-5 py-2.5 text-xs font-semibold text-ink transition hover:border-pink md:border-ivory/60 md:bg-ink/25 md:text-ivory md:backdrop-blur-sm md:hover:border-ivory/90 md:hover:bg-ink/40 sm:text-sm"
                >
                  Visit us
                </a>
              </div>
            </div>
          </div>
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
                        <img src={l.src} alt={l.alt} loading="lazy" decoding="async"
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
