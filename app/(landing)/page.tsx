import { prisma } from '@/lib/prisma';
import { getSettings } from '@/lib/store';
import { contactInfo, googleSummary, parseReviews } from '@/lib/contact';
import { Hero } from '@/components/store/Hero';
import { Parallax, Reveal } from '@/components/store/Reveal';
import { Reviews } from '@/components/landing/Reviews';
import { EnquiryForm } from '@/components/landing/EnquiryForm';
import { ArchReveal, BigBloom, Magnetic, RiseWords, VelocityRibbon } from '@/components/landing/Motion';
import { InstaTile } from '@/components/landing/InstaTile';
import { ReelEmbed } from '@/components/landing/ReelEmbed';
import { GardenScene } from '@/components/illustrations/Scenes';
import { LineIcon } from '@/components/illustrations/Icons';
import { BowFlourish, KolamDivider, Periwinkle } from '@/components/illustrations/Botanicals';

const LOOK_ART: Record<string, string> = {
  sarees: '/assets/illustrations/look-saree.jpg',
  kurtas: '/assets/illustrations/look-kurta.jpg',
  lehengas: '/assets/illustrations/look-lehenga.jpg',
  anarkalis: '/assets/illustrations/look-anarkali.jpg',
};
const INSTA_TILES = [
  '/assets/illustrations/look-saree.jpg', '/assets/illustrations/hero-team-scene.jpg', '/assets/illustrations/look-kurta.jpg',
  '/assets/illustrations/look-lehenga.jpg', '/assets/illustrations/story-her-scene.jpg', '/assets/illustrations/look-anarkali.jpg',
];

export default async function Landing() {
  const s = await getSettings();
  const c = contactInfo(s);
  const cats = await prisma.category.findMany({ where: { active: true }, orderBy: { sortOrder: 'asc' } });
  const heroLooks = ([['sarees', 'saree'], ['kurtas', 'kurta'], ['lehengas', 'lehenga'], ['anarkalis', 'anarkali']] as const).flatMap(([slug, look]) => {
    const cat = cats.find((x) => x.slug === slug);
    return cat ? [{ look, slug, name: cat.name, from: 0 }] : [];
  });
  const reviews = parseReviews(s.reviews);
  let uploaded: string[] = [];
  try { const a = JSON.parse(s.instagram_images || '[]'); if (Array.isArray(a)) uploaded = a.filter((x) => typeof x === 'string'); } catch { /* not set */ }
  const tiles = uploaded.length ? uploaded : INSTA_TILES;
  const ask = (name: string) => c.whatsappUrl(`Hi Aval Boutiques! I'd like to know more about your ${name.toLowerCase()}.`);

  const pillars = [
    { k: 'silk' as const, t: 'Picked by hand', d: 'We choose every piece ourselves. Fabric first, always.' },
    { k: 'heart' as const, t: 'Rooted in Tamil craft', d: 'Kanchi silks. Chettinad checks. Block prints. Styled for today.' },
    { k: 'chat' as const, t: 'Here to help', d: 'Not sure of a colour or size? Message us. We’re happy to help.' },
  ];

  return (
    <>
      <Hero title={s.hero_title} subtitle={s.hero_subtitle} looks={heroLooks}
        lines={[s.hero_line_1, s.hero_line_2, s.hero_line_3, s.hero_line_4].map((l) => l || '')} />

      {/* collection ribbon, reacts to scroll speed */}
      <VelocityRibbon items={cats.map((x) => x.name)} className="border-y border-line bg-pink py-4 text-ivory md:py-5" />

      {/* about */}
      <section id="about" className="isolate relative scroll-mt-20 overflow-hidden">
        <BigBloom size={520} depth={1.2} className="-right-40 top-10 opacity-80" />
        <BigBloom size={260} depth={0.6} tint="#FBEFD3" className="-left-24 bottom-40 opacity-90" />
        <div className="container-x relative grid items-center gap-12 py-14 md:py-28 lg:grid-cols-12">
          <Parallax speed={24} className="mx-auto w-full max-w-[18rem] sm:max-w-md lg:col-span-5">
            <GardenScene />
          </Parallax>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal><p className="kicker text-berry">who we are</p></Reveal>
            <h2 className="t-h2 mt-1 text-green"><RiseWords text="Aval means “her” in Tamil" /></h2>
            <Reveal delay={0.1}><BowFlourish className="mt-3 h-5 w-48" /></Reveal>
            <Reveal delay={0.15}><p className="mt-5 max-w-[60ch] text-[1.05rem] leading-[1.75] text-ink/80 md:mt-6 md:text-[1.15rem]">{s.story}</p></Reveal>
          </div>
        </div>
        <div className="container-x relative pb-14 md:pb-28">
          <div className="grid border-t border-line md:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.08} className={`py-7 md:py-9 md:px-8 ${i ? 'border-t border-line md:border-l md:border-t-0' : 'md:pl-0'}`}>
                <span className="text-pink"><LineIcon kind={p.k} className="h-8 w-8" /></span>
                <h3 className="t-h3 mt-4 text-green">{p.t}</h3>
                <p className="mt-2 leading-relaxed text-muted">{p.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* collections, explained */}
      <section id="collections" className="isolate relative scroll-mt-20 overflow-hidden border-y border-line bg-sandal/50">
        <BigBloom size={600} depth={1.4} className="-left-64 top-[30%] opacity-70" />
        <BigBloom size={380} depth={0.8} className="-right-40 top-[62%] opacity-70" />
        <div className="container-x relative py-14 md:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <p className="kicker text-berry">our collections</p>
            <h2 className="t-h2 mt-1 text-green"><RiseWords text="What you’ll find at Aval" /></h2>
            <KolamDivider className="mx-auto mt-3 h-7" />
            <p className="mt-3 text-muted">Seven collections. Everyday cottons to bridal silks. Ask us about any of them.</p>
          </div>
          <div className="mt-10 space-y-14 md:mt-14 md:space-y-24">
            {cats.map((cat, i) => {
              const art = LOOK_ART[cat.slug] || cat.image;
              const flip = i % 2 === 1;
              return (
                <Reveal key={cat.id}>
                  <article id={`collection-${cat.slug}`} className="grid scroll-mt-24 items-center gap-6 md:grid-cols-12 md:gap-12">
                    <div className={`relative mx-auto w-[72%] max-w-[17rem] md:w-full md:max-w-sm md:col-span-5 ${flip ? 'md:order-2 md:col-start-8' : ''}`}>
                      <ArchReveal src={art} alt={`Illustration for ${cat.name}`} />
                    </div>
                    <div className={`md:col-span-6 ${flip ? 'md:order-1 md:col-start-1' : 'md:col-start-7'}`}>
                      <p className="text-sm font-semibold tabular-nums text-gold-deep">{String(i + 1).padStart(2, '0')} / {String(cats.length).padStart(2, '0')}</p>
                      <h3 className="mt-2 font-display text-[clamp(2rem,3.4vw,3rem)] leading-tight text-green">{cat.name}</h3>
                      <p className="mt-3 max-w-[52ch] text-[1rem] leading-[1.7] text-ink/80 md:mt-4 md:text-[1.05rem]">{cat.description}</p>
                      {c.whatsappUrl() && (
                        <a href={ask(cat.name)} target="_blank" rel="noreferrer" className="link-line mt-6 inline-block text-[15px] text-green">Ask about {cat.name.toLowerCase()}</a>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* instagram */}
      {c.instagramUrl && (
        <section id="instagram" className="scroll-mt-20">
          <div className="container-x py-14 md:py-28">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="kicker text-berry">follow along</p>
                <h2 className="t-h2 mt-1 text-green"><RiseWords text={`@${c.handle}`} /></h2>
                <p className="mt-3 max-w-md text-muted">New arrivals and styling ideas. See them first on Instagram.</p>
              </div>
              <Magnetic><a href={c.instagramUrl} target="_blank" rel="noreferrer" className="btn">Follow on Instagram</a></Magnetic>
            </div>
            <div className={`mt-8 grid gap-4 md:mt-10 ${s.instagram_reel ? 'lg:grid-cols-12 lg:gap-6' : ''}`}>
              {s.instagram_reel && (
                <Reveal className="lg:col-span-5">
                  <ReelEmbed src={s.instagram_reel} handle={c.handle} profileUrl={c.instagramUrl} />
                </Reveal>
              )}
              <div className={`grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-4 ${s.instagram_reel ? 'content-start lg:col-span-7 lg:grid-cols-2' : ''}`}>
                {tiles.slice(0, s.instagram_reel ? 4 : 6).map((src, i) => (
                  <InstaTile key={src} src={src} i={i} href={c.instagramUrl} handle={c.handle} />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* reviews */}
      {(reviews.length > 0 || googleSummary(s)) && (
        <section id="reviews" className="scroll-mt-20 border-y border-line bg-pink-soft/40">
          <div className="container-x py-14 md:py-28"><Reviews reviews={reviews} google={googleSummary(s)} /></div>
        </section>
      )}

      {/* visit + enquiry */}
      <section id="visit" className="isolate relative scroll-mt-20 overflow-hidden">
        <BigBloom size={460} depth={1} className="-left-72 -top-40 opacity-40 md:-left-52 md:-top-20 md:opacity-70" />
        <div className="container-x grid gap-10 py-14 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="kicker text-berry">come say vanakkam</p>
            <h2 className="t-h2 mt-1 text-green"><RiseWords text="Visit the boutique" /></h2>
            <dl className="mt-8 space-y-6">
              {c.address && (
                <div className="flex gap-4"><dt className="text-pink"><LineIcon kind="silk" className="h-6 w-6" /><span className="sr-only">Address</span></dt>
                  <dd><a href={c.mapsUrl} target="_blank" rel="noreferrer" className="link-u leading-relaxed">{c.address}</a></dd></div>
              )}
              {c.phones.length > 0 && (
                <div className="flex gap-4"><dt className="text-pink"><LineIcon kind="chat" className="h-6 w-6" /><span className="sr-only">Phone</span></dt>
                  <dd className="space-x-3">{c.phones.map((p) => <a key={p} href={c.tel(p)} className="link-u">{p}</a>)}</dd></div>
              )}
              {c.email && (
                <div className="flex gap-4"><dt className="text-pink"><LineIcon kind="heart" className="h-6 w-6" /><span className="sr-only">Email</span></dt>
                  <dd><a href={`mailto:${c.email}`} className="link-u break-all">{c.email}</a></dd></div>
              )}
            </dl>
            {c.mapsEmbed && (
              <div className="mt-8 aspect-[4/3] overflow-hidden border border-line bg-sandal">
                <iframe title="Map to Aval Boutiques" src={c.mapsEmbed} className="h-full w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
            )}
          </div>
          <div className="relative lg:col-span-6 lg:col-start-7">
            <div className="pointer-events-none absolute -right-4 -top-8 hidden md:block"><Periwinkle size={70} /></div>
            {(s.whatsapp || '').replace(/\D/g, '') ? (
              <EnquiryForm whatsapp={(s.whatsapp || '').replace(/\D/g, '')} collections={cats.map((x) => x.name)} />
            ) : (
              <p className="border border-line bg-paper p-8 text-muted">Add a WhatsApp number in Admin → Settings to show the enquiry form.</p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
