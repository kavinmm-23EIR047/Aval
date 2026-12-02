import Link from 'next/link';
import { STORE_SETTINGS } from '@/lib/catalog';
import { Reveal } from '@/components/store/Reveal';
import { LineIcon } from '@/components/illustrations/Icons';
import { GardenScene } from '@/components/illustrations/Scenes';
import { Figure } from '@/components/illustrations/Figures';

export const metadata = { title: 'Our story' };

export default function About() {
  const s = STORE_SETTINGS;
  const values = [
    { k: 'silk' as const, t: 'Quality fabrics', d: 'Breathable cottons and festive blends selected for everyday comfort and longevity.' },
    { k: 'heart' as const, t: 'Versatile style', d: 'Silhouettes crafted for workdays, casual outings, and special celebrations.' },
    { k: 'exchange' as const, t: 'Honest & simple', d: 'Transparent pricing, inclusive sizing, and straightforward 7-day exchanges.' },
  ];
  return (
    <>
      <section className="border-b border-line">
        <div className="container-x grid items-center gap-12 py-14 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="t-kicker uppercase tracking-[0.16em]">Aval Boutique</p>
            <h1 className="t-hero mt-4 text-ink">Our story</h1>
            <Reveal delay={0.1}><p className="mt-8 max-w-[54ch] text-lg leading-[1.7] text-ink/85">{s.story}</p></Reveal>
          </div>
          <div className="relative mx-auto w-[86%] max-w-md pt-6 lg:col-span-5 lg:col-start-8 lg:w-full">
            <div className="arch pointer-events-none absolute inset-x-0 bottom-0 top-6 translate-x-3.5 -translate-y-3.5 border border-gold" />
            <div className="arch relative aspect-[10/13] overflow-hidden"><Figure look="saree" className="h-full w-full" /></div>
          </div>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <h2 className="t-h2 max-w-xl text-ink">What we stand for</h2>
        <div className="mt-12 grid border-t border-line md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.t} delay={i * 0.08} className={`py-10 md:px-8 ${i > 0 ? 'border-t border-line md:border-l md:border-t-0' : 'md:pl-0'}`}>
              <span className="text-gold-deep"><LineIcon kind={v.k} className="h-8 w-8" /></span>
              <h3 className="t-h3 mt-5">{v.t}</h3>
              <p className="mt-3 leading-relaxed text-muted">{v.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-vanilla text-ink">
        <div className="container-x grid items-center gap-12 py-20 lg:grid-cols-12">
          <div className="mx-auto w-full max-w-md lg:col-span-5">
            <GardenScene />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="t-h2 text-ink">Visit the boutique</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">Find us in {s.address || 'Tiruppur, Tamil Nadu'}, or reach out on WhatsApp for sizing and fabric details.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/shop" className="btn">Explore collection <span className="arrow" aria-hidden>→</span></Link>
              {s.whatsapp && <a href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noreferrer" className="btn btn-gold">WhatsApp</a>}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
