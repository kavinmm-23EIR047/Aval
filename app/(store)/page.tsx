import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { getSettings, toView } from '@/lib/store';
import { inr } from '@/lib/format';
import { Hero } from '@/components/store/Hero';
import { CategoryRail } from '@/components/store/CategoryRail';
import { CopyCode, ProductTabs, Testimonials } from '@/components/store/HomeSections';
import { Parallax, Reveal } from '@/components/store/Reveal';
import { LineIcon } from '@/components/illustrations/Icons';
import { GardenScene } from '@/components/illustrations/Scenes';
import { BotanicalSprig, BowFlourish, KolamDivider, Periwinkle, SparkleStar } from '@/components/illustrations/Botanicals';

export default async function Home() {
  const s = await getSettings();
  const include = { category: true };
  const [cats, featured, fresh, sale, coupon] = await Promise.all([
    prisma.category.findMany({ where: { active: true }, orderBy: { sortOrder: 'asc' }, include: { _count: { select: { products: { where: { active: true } } } } } }),
    prisma.product.findMany({ where: { active: true, featured: true }, include, take: 8, orderBy: { createdAt: 'desc' } }),
    prisma.product.findMany({ where: { active: true, isNew: true }, include, take: 8, orderBy: { createdAt: 'desc' } }),
    prisma.product.findMany({ where: { active: true, comparePrice: { gt: 0 } }, include, take: 8, orderBy: { createdAt: 'desc' } }),
    prisma.coupon.findFirst({ where: { active: true, OR: [{ expiresAt: null }, { expiresAt: { gt: new Date() } }] }, orderBy: { createdAt: 'asc' } }),
  ]);
  // one illustrated look per category, with its live starting price
  const mins = await prisma.product.groupBy({ by: ['categoryId'], where: { active: true }, _min: { price: true } });
  const heroLooks = ([['sarees', 'saree'], ['kurtas', 'kurta'], ['lehengas', 'lehenga'], ['anarkalis', 'anarkali']] as const).flatMap(([slug, look]) => {
    const c = cats.find((x) => x.slug === slug);
    const from = c && mins.find((m) => m.categoryId === c.id)?._min.price;
    return c && from ? [{ look, slug, name: c.name, from }] : [];
  });
  const free = Number(s.free_shipping_min || 0);

  const promises = [
    { k: 'silk' as const, t: 'Fabric you can feel', d: 'Pure silks and breathable cottons, checked piece by piece.' },
    { k: 'truck' as const, t: free ? `Free shipping over ${inr(free)}` : 'Shipping across India', d: 'Dispatched in 2–3 days, delivered in 4–7.' },
    { k: 'exchange' as const, t: '7-day exchange', d: 'Unworn with tags? Swap the size or style, no fuss.' },
    { k: 'chat' as const, t: 'Styling on WhatsApp', d: 'Not sure about fit or colour? Message us before you buy.' },
  ];

  return (
    <>
      <Hero title={s.hero_title} subtitle={s.hero_subtitle} looks={heroLooks}
        lines={[s.hero_line_1, s.hero_line_2, s.hero_line_3, s.hero_line_4].map((l) => l || '')} />

      {/* ticker */}
      <section className="overflow-hidden bg-green py-5 text-ivory" aria-hidden>
        <div className="flex w-max animate-marquee items-center whitespace-nowrap font-display text-3xl italic md:text-4xl">
          {[...cats, ...cats, ...cats].map((c, i) => (
            <span key={i} className="flex items-center">
              <span className="px-8">{c.name}</span>
              <Periwinkle size={26} still />
            </span>
          ))}
        </div>
      </section>

      {/* collections */}
      <section className="container-x py-14 md:py-20">
        <div className="mb-7 grid gap-5 lg:mb-9 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="mb-1 flex items-baseline gap-2">
              <span className="font-script text-[2rem] leading-none text-berry md:text-[2.4rem]">New</span>
              <span className="font-display text-lg font-medium text-berry md:text-xl">Collections</span>
              <SparkleStar size={12} className="self-center opacity-80" />
            </p>
            <h2 className="t-h2 text-green">Shop by collection</h2>
            <KolamDivider className="mt-3 h-7" />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5"><p className="t-lead">From everyday cotton kurtas to bridal lehengas. Pick the silhouette that feels like her.</p></Reveal>
        </div>
        <CategoryRail categories={cats.map((c) => ({ name: c.name, slug: c.slug, image: c.image, description: c.description, count: c._count.products }))} />
      </section>

      {/* products */}
      <section className="container-x pb-20 md:pb-28">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <Reveal>
            <p className="font-script text-[1.95rem] leading-none text-berry md:text-[2.25rem]">Curated</p>
            <h2 className="t-h2 text-green">The edit</h2>
          </Reveal>
          <Reveal><Link href="/shop" className="link-line text-[15px]">View all products</Link></Reveal>
        </div>
        <ProductTabs tabs={[
          { key: 'featured', label: 'Handpicked', items: featured.map(toView) },
          { key: 'new', label: 'New arrivals', items: fresh.map(toView) },
          { key: 'sale', label: 'On sale', items: sale.map(toView) },
        ]} />
      </section>

      {/* story */}
      <section className="relative overflow-hidden bg-green text-ivory">
        <div className="container-x grid items-center gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-8">
          <Parallax speed={30} className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <GardenScene />
          </Parallax>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <p className="font-tamil text-2xl text-gold">அவள்</p>
                <span className="font-script text-[1.85rem] leading-none text-gold/90">the essence of her</span>
              </div>
            </Reveal>
            <Reveal delay={0.08}><h2 className="t-h2 mt-3">Named after her, in Tamil</h2></Reveal>
            <Reveal delay={0.16}><p className="mt-7 max-w-[60ch] font-display text-[1.3rem] leading-[1.65] text-ivory/85">{s.story}</p></Reveal>
            <Reveal delay={0.24}>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/about" className="btn btn-light">Read our story <span className="arrow" aria-hidden>→</span></Link>
                <Link href="/shop?category=kurtas" className="btn btn-ghost !text-ivory ![box-shadow:inset_0_0_0_1px_rgba(247,242,232,.5)] hover:!text-ink before:!bg-ivory">Shop kurtas</Link>
              </div>
            </Reveal>
          </div>
        </div>
        <p className="v-text absolute right-5 top-1/2 hidden -translate-y-1/2 text-ivory/40 xl:block">the essence of her</p>
      </section>

      {/* promises */}
      <section className="border-b border-line bg-paper/45">
        <div className="container-x grid grid-cols-2 lg:grid-cols-4">
          {promises.map((p, i) => (
            <Reveal
              key={p.t}
              delay={i * 0.05}
              y={10}
              className={`p-4 sm:p-6 lg:px-6 lg:py-8 ${i % 2 === 1 ? 'border-l' : ''} ${i >= 2 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''} border-line first:lg:pl-0 last:lg:pr-0`}
            >
              <div className="inline-grid h-8 w-8 place-items-center rounded-full bg-sandal/80 text-gold-deep">
                <LineIcon kind={p.k} className="h-[18px] w-[18px]" />
              </div>
              <p className="mt-2.5 font-display text-[1.05rem] leading-snug text-green sm:text-xl">{p.t}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">{p.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* offer */}
      {coupon && (
        <section className="container-x py-14 md:py-20">
          <Reveal>
            <div className="relative grid items-center gap-8 overflow-hidden border border-line bg-sandal/60 p-8 md:p-14 lg:grid-cols-12">
              <BotanicalSprig className="pointer-events-none absolute -bottom-6 -right-4 hidden w-36 opacity-80 md:block" />
              <SparkleStar size={14} className="pointer-events-none absolute left-6 top-6 opacity-75" />
              <div className="relative lg:col-span-7">
                <p className="flex items-baseline gap-2">
                  <span className="font-script text-[2rem] leading-none text-berry">Welcome</span>
                  <span className="t-kicker">offer</span>
                </p>
                <h2 className="t-h2 mt-2 text-green">{coupon.type === 'percent' ? `${coupon.value}% off` : `${inr(coupon.value)} off`} your first Aval piece</h2>
                <BowFlourish className="mt-3 h-5 w-44 opacity-80" />
                <p className="t-lead mt-3 max-w-lg">{coupon.description}{coupon.minOrder ? ` on orders above ${inr(coupon.minOrder)}` : ''}. Apply the code at checkout.</p>
              </div>
              <div className="relative flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-center">
                <CopyCode code={coupon.code} />
                <Link href="/shop" className="btn">Start shopping</Link>
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {/* testimonials */}
      <section className="container-x pb-24 md:pb-32">
        <Testimonials />
      </section>
    </>
  );
}
