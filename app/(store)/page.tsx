import Link from 'next/link';
import { CATEGORIES, PRODUCTS, STORE_SETTINGS } from '@/lib/catalog';
import { Hero } from '@/components/store/Hero';
import { CategoryRail } from '@/components/store/CategoryRail';
import { ProductTabs, Testimonials } from '@/components/store/HomeSections';
import { Parallax, Reveal } from '@/components/store/Reveal';
import { GardenScene } from '@/components/illustrations/Scenes';
import { HairlineDivider } from '@/components/illustrations/Botanicals';

export default function Home() {
  const s = STORE_SETTINGS;
  const cats = CATEGORIES.filter((c) => c.active).map((c) => ({
    ...c,
    count: PRODUCTS.filter((p) => p.active && p.categoryId === c.id).length,
  }));
  const featured = PRODUCTS.filter((p) => p.active && p.featured).slice(0, 8);
  const fresh = PRODUCTS.filter((p) => p.active && p.isNew).slice(0, 8);
  const sale = PRODUCTS.filter((p) => p.active && p.comparePrice > p.price).slice(0, 8);

  const heroLooks = ([
    ['threefold-grace', 'saree'],
    ['cool-set', 'kurta'],
    ['flowy-anarkali', 'anarkali'],
    ['fashion-flow-fits', 'lehenga'],
  ] as const).flatMap(([slug, look]) => {
    const c = cats.find((x) => x.slug === slug);
    const prices = c ? PRODUCTS.filter((p) => p.active && p.categoryId === c.id).map((p) => p.price) : [];
    const from = prices.length ? Math.min(...prices) : 0;
    return c && from ? [{ look, slug, name: c.name, from }] : [];
  });

  return (
    <>
      <Hero title={s.hero_title} subtitle={s.hero_subtitle} looks={heroLooks} />

      {/* categories */}
      <section id="categories" className="border-t border-line bg-vanilla py-14 md:py-20">
        <div className="container-x">
          <div className="mb-7 lg:mb-9">
            <Reveal>
              <p className="t-kicker uppercase tracking-[0.14em]">Categories</p>
              <h2 className="t-h2 mt-2 text-ink">Shop by category</h2>
              <HairlineDivider className="mt-3" />
            </Reveal>
          </div>
          <CategoryRail categories={cats.map((c) => ({ name: c.name, slug: c.slug, image: c.image, description: c.description, count: c.count }))} />
        </div>
      </section>

      {/* products */}
      <section className="container-x pb-20 pt-4 md:pb-28">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <Reveal>
            <p className="t-kicker uppercase tracking-[0.14em]">New arrivals</p>
            <h2 className="t-h2 mt-2 text-ink">Our products</h2>
          </Reveal>
          <Reveal><Link href="/shop" className="link-line text-[15px]">All products</Link></Reveal>
        </div>
        <ProductTabs tabs={[
          { key: 'featured', label: 'Handpicked', items: featured },
          { key: 'new', label: 'New arrivals', items: fresh },
          { key: 'sale', label: 'On sale', items: sale },
        ]} />
      </section>

      {/* about us — clean Vanilla canvas */}
      <section className="relative overflow-hidden border-y border-line bg-vanilla text-ink">
        <div className="container-x grid items-center gap-12 py-20 md:py-24 lg:grid-cols-12 lg:gap-8">
          <Parallax speed={30} className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <GardenScene />
          </Parallax>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <p className="t-kicker uppercase tracking-[0.18em]">Tiruppur, Tamil Nadu</p>
            </Reveal>
            <Reveal delay={0.08}><h2 className="t-h2 mt-3 text-ink">About us</h2></Reveal>
            <Reveal delay={0.16}><p className="mt-6 max-w-[54ch] text-lg leading-[1.7] text-muted">{s.story}</p></Reveal>
            <Reveal delay={0.24}>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/about" className="btn">About us <span className="arrow" aria-hidden>→</span></Link>
                <Link href="/shop?category=threefold-grace" className="btn btn-gold">Shop sets</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* customer reviews */}
      <section className="container-x py-20 md:py-28">
        <Testimonials />
      </section>
    </>
  );
}
