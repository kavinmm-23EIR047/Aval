import { prisma } from '@/lib/prisma';
import { getSettings } from '@/lib/store';
import { contactInfo, googleSummary, parseReviews } from '@/lib/contact';
import { Hero } from '@/components/store/Hero';
import { Parallax, Reveal } from '@/components/store/Reveal';
import { Reviews } from '@/components/landing/Reviews';
import { EnquiryForm } from '@/components/landing/EnquiryForm';
import { BigBloom, Magnetic, RiseWords, VelocityRibbon } from '@/components/landing/Motion';
import { CollectionsShowcase } from '@/components/landing/CollectionsShowcase';
import { ReelEmbed } from '@/components/landing/ReelEmbed';
import { GardenScene } from '@/components/illustrations/Scenes';
import { LineIcon } from '@/components/illustrations/Icons';
import { Wordmark } from '@/components/illustrations/Wordmark';
import { BowFlourish, KolamDivider, Periwinkle } from '@/components/illustrations/Botanicals';
import { JsonLd } from '@/components/seo/JsonLd';
import { absoluteUrl, getSiteUrl, SITE_DESCRIPTION, SITE_ICON_512, SITE_NAME, SITE_OG_IMAGE } from '@/lib/seo';

const LOOK_ART: Record<string, string> = {
  kurtis: '/assets/illustrations/collection-kurtis.jpg',
  'co-ords': '/assets/illustrations/collection-co-ords.jpg',
  'salwar-sets': '/assets/illustrations/collection-salwar-sets.jpg',
  sarees: '/assets/illustrations/collection-sarees.jpg',
  'salwar-fabrics': '/assets/illustrations/collection-salwar-fabrics.jpg',
  'night-wear': '/assets/illustrations/collection-night-wear.jpg',
};

export default async function Landing() {
  const s = await getSettings();
  const c = contactInfo(s);
  const cats = await prisma.category.findMany({ where: { active: true }, orderBy: { sortOrder: 'asc' } });
  const catName = (slug: string, fallback: string) => cats.find((x) => x.slug === slug)?.name || fallback;
  const heroLooks = [
    { slug: 'sarees', name: catName('sarees', 'Sarees'), src: '/assets/illustrations/look-saree.jpg', who: 'Meenakshi', tamil: 'சேலை', alt: 'Illustration of Meenakshi in a saree' },
    { slug: 'kurtis', name: catName('kurtis', 'Kurtis'), src: '/assets/illustrations/look-kurta.jpg', who: 'Divya', tamil: 'பருத்தி', alt: 'Illustration of Divya in a kurti' },
    { slug: 'salwar-sets', name: catName('salwar-sets', 'Salwar Sets'), src: '/assets/illustrations/look-salwar-set.jpg', who: 'Nila', tamil: 'சல்வார்', alt: 'Illustration of Nila in a salwar set' },
    { slug: 'co-ords', name: catName('co-ords', 'Co-ords'), src: '/assets/illustrations/look-coords.jpg', who: 'Priya', tamil: 'லினன்', alt: 'Illustration of Priya in a co-ord set' },
  ];
  const reviews = parseReviews(s.reviews);
  const ask = (name: string) => c.whatsappUrl(`Hi Aval Boutiques! I'd like to know more about your ${name.toLowerCase()}.`);

  const pillars = [
    { k: 'silk' as const, t: 'Thoughtfully curated', d: 'Beautifully you.' },
    { k: 'heart' as const, t: 'Inspired by her', d: 'For everything that she stands for.' },
    { k: 'chat' as const, t: 'Fashion without boundaries', d: 'For every essence of you.' },
  ];

  const google = googleSummary(s);
  const storeName = s.store_name || SITE_NAME;
  const siteUrl = getSiteUrl();
  const sameAs = [c.instagramUrl, c.mapsUrl].filter(Boolean);

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: storeName,
        description: SITE_DESCRIPTION,
        inLanguage: 'en-IN',
      },
      {
        '@type': 'ClothingStore',
        '@id': `${siteUrl}/#organization`,
        name: storeName,
        description: s.story || SITE_DESCRIPTION,
        url: siteUrl,
        logo: absoluteUrl(SITE_ICON_512),
        image: absoluteUrl(SITE_OG_IMAGE),
        ...(c.phones[0] ? { telephone: c.phones[0] } : {}),
        ...(c.email ? { email: c.email } : {}),
        priceRange: '₹₹',
        currenciesAccepted: 'INR',
        address: {
          '@type': 'PostalAddress',
          streetAddress: c.address || 'Coimbatore',
          addressLocality: 'Coimbatore',
          addressRegion: 'Tamil Nadu',
          addressCountry: 'IN',
        },
        ...(sameAs.length > 0 ? { sameAs } : {}),
        ...(google && google.count > 0
          ? {
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: google.rating.toFixed(1),
                reviewCount: google.count,
              },
            }
          : {}),
      },
    ],
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <Hero title={s.hero_title} subtitle={s.hero_subtitle} looks={heroLooks} collectionsCount={cats.length}
        lines={[s.hero_line_1, s.hero_line_2, s.hero_line_3, s.hero_line_4].map((l) => l || '')} />

      {/* collection ribbon, reacts to scroll speed */}
      <VelocityRibbon items={cats.map((x) => x.name)} className="border-y border-line bg-pink py-4 text-ivory md:py-5" />

      {/* about */}
      <section id="about" className="isolate relative scroll-mt-20 overflow-hidden">
        <BigBloom size={520} depth={1.2} className="-right-40 top-10 opacity-80" />
        <BigBloom size={260} depth={0.6} tint="#FBEFD3" className="-left-24 bottom-40 opacity-90" />
        <div className="container-x relative grid items-center gap-10 py-14 md:py-24 lg:grid-cols-12 lg:gap-14">
          <Parallax speed={18} className="mx-auto flex w-full max-w-[21rem] flex-col items-center sm:max-w-[25rem] lg:col-span-5 lg:max-w-[28rem]">
            <div className="w-full">
              <GardenScene />
            </div>
            <div className="mt-5 w-full max-w-[22rem] rounded-2xl border border-line bg-paper/90 px-5 py-4 text-center shadow-[0_14px_40px_-24px_rgba(59,48,52,0.2)] backdrop-blur-sm">
              <p className="font-tamil text-2xl leading-none text-gold-deep">அவள்</p>
              <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-berry">the essence of her</p>
              <p className="mt-2 text-xs text-muted">Coimbatore · Women-owned boutique</p>
            </div>
          </Parallax>
          <div className="lg:col-span-7">
            <Reveal><p className="kicker text-berry">who we are</p></Reveal>
            <h2 className="t-h2 mt-1 text-green"><RiseWords text="Aval means “her” in Tamil" /></h2>
            <Reveal delay={0.1}><BowFlourish className="mt-3 h-5 w-48" /></Reveal>
            <Reveal delay={0.15}>
              {(() => {
                const paras = (s.story || '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
                const hasSignOff = paras.length >= 4 && /shop\.\s*celebrate/i.test(paras[paras.length - 2]);
                const body = hasSignOff ? paras.slice(0, -2) : paras;
                const signOff = hasSignOff ? paras.slice(-2) : [];
                return (
                  <div className="mt-5 max-w-[58ch] space-y-3.5 text-[0.98rem] leading-[1.7] text-ink/80 md:mt-6 md:text-[1.04rem]">
                    {body.map((para, i) => (
                      <p key={i} className={i === 0 ? 'font-display text-[1.2rem] font-semibold leading-snug text-green md:text-[1.35rem]' : ''}>
                        {para}
                      </p>
                    ))}
                    {signOff.length > 0 && (
                      <div className="mt-5 border-t border-line pt-4">
                        <p className="font-display text-[1.05rem] font-semibold tracking-wide text-berry md:text-[1.15rem]">
                          {signOff[0]}
                        </p>
                        {signOff[1] && (
                          <p className="mt-1 text-sm font-medium text-muted">
                            {signOff[1]}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })()}
            </Reveal>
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
      <section id="collections" className="isolate relative scroll-mt-20 overflow-x-clip border-y border-line bg-sandal/50">
        <BigBloom size={600} depth={1.4} className="-left-64 top-[30%] opacity-70" />
        <BigBloom size={380} depth={0.8} className="-right-40 top-[62%] opacity-70" />
        <div className="container-x relative py-14 md:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <p className="kicker text-berry">our collections</p>
            <h2 className="t-h2 mt-1 text-green"><RiseWords text="What you’ll find at Aval" /></h2>
            <KolamDivider className="mx-auto mt-3 h-7" />
            <p className="mt-3 text-muted">From everyday kurtis and sarees to soft night wear. Ask us about any of them.</p>
          </div>
          <CollectionsShowcase
            items={cats.map((cat) => ({
              id: cat.id,
              name: cat.name,
              slug: cat.slug,
              description: cat.description,
              image: cat.image || LOOK_ART[cat.slug] || '',
              whatsappHref: c.whatsappUrl() ? ask(cat.name) : undefined,
            }))}
          />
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
            <div
              className={`mt-8 grid items-stretch gap-5 md:mt-10 lg:gap-6 ${
                s.instagram_reel && s.instagram_reel_2
                  ? 'lg:grid-cols-3'
                  : s.instagram_reel || s.instagram_reel_2
                    ? 'lg:grid-cols-12'
                    : ''
              }`}
            >
              {s.instagram_reel && (
                <Reveal className={s.instagram_reel_2 ? 'h-full' : 'h-full lg:col-span-5'}>
                  <ReelEmbed src={s.instagram_reel} handle={c.handle} profileUrl={c.instagramUrl} label="The women behind Aval" subtitle="Featured reel" />
                </Reveal>
              )}
              {s.instagram_reel_2 && (
                <Reveal delay={0.05} className={s.instagram_reel ? 'h-full' : 'h-full lg:col-span-5'}>
                  <ReelEmbed src={s.instagram_reel_2} handle={c.handle} profileUrl={c.instagramUrl} label="Inside the boutique" subtitle="Boutique tour" />
                </Reveal>
              )}
              <Reveal
                delay={0.08}
                className={
                  s.instagram_reel && s.instagram_reel_2
                    ? 'h-full'
                    : s.instagram_reel || s.instagram_reel_2
                      ? 'h-full lg:col-span-7'
                      : 'h-full'
                }
              >
                <div className="mx-auto flex h-full w-full max-w-sm flex-col overflow-hidden rounded-[1.75rem] border border-line bg-paper shadow-[0_24px_60px_-30px_rgba(59,48,52,0.18)] lg:max-w-none">
                  {/* Matching card header */}
                  <div className="flex h-[68px] shrink-0 items-center gap-3 border-b border-line px-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-tr from-gold to-pink p-[2px]">
                      <span className="grid h-full w-full place-items-center rounded-full bg-ivory pt-1">
                        <Wordmark size={11} immediate />
                      </span>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-ink">Aval Boutiques</span>
                      <span className="block text-xs text-muted">Coimbatore showroom</span>
                    </span>
                    <a href="#visit" className="btn btn-sm !h-8 !px-3 !text-xs">Visit us</a>
                  </div>

                  {/* Matching media height */}
                  <div className="relative h-[460px] w-full overflow-hidden sm:h-[500px] lg:h-[520px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/assets/illustrations/boutique-interior.jpg"
                      alt="Illustrated view of Aval Boutiques showroom in Coimbatore"
                      loading="lazy"
                      className="h-full w-full object-cover object-center"
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#3B2A30]/75 via-[#3B2A30]/35 to-transparent"
                    />

                    {/* Simple editorial description of the boutique space */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-5 pb-5 text-ivory">
                      <div className="pointer-events-auto flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-paper/95 px-3 py-1 text-ink shadow-sm">
                          <span className="h-2 w-2 rounded-full bg-pink" />
                          <span>Women-owned</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-ivory/35 bg-ink/35 px-3 py-1 text-ivory backdrop-blur-sm">
                          <span>Open daily · 9 PM</span>
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-[family-name:var(--font-logo)] text-xl font-bold leading-tight text-ivory drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]">
                        Step inside Aval Boutiques
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-ivory/95 drop-shadow-[0_1px_6px_rgba(0,0,0,0.35)]">
                        A calm, welcoming space to feel every cotton, linen and silk weave in person, try silhouettes at ease, and get personal styling help.
                      </p>
                    </div>
                  </div>

                  {/* Matching card footer */}
                  <div className="flex h-[52px] shrink-0 items-center justify-between border-t border-line px-4 text-sm">
                    <span className="kicker truncate text-berry">Vilankuruchi Road</span>
                    {c.mapsUrl ? (
                      <a href={c.mapsUrl} target="_blank" rel="noreferrer" className="link-line shrink-0 text-green">Get directions</a>
                    ) : (
                      <a href="#visit" className="link-line shrink-0 text-green">Visit boutique</a>
                    )}
                  </div>
                </div>
              </Reveal>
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
