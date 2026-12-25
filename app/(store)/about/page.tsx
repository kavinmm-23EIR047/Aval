import Link from 'next/link';
import { getSettings } from '@/lib/store';
import { Reveal } from '@/components/store/Reveal';
import { LineIcon } from '@/components/illustrations/Icons';
import { GardenScene } from '@/components/illustrations/Scenes';
import { Figure } from '@/components/illustrations/Figures';

export const metadata = {
  title: 'Our story',
  description: 'Aval means “her” in Tamil. Discover the story behind Aval Boutiques, Coimbatore — handpicked sarees, kurtis, salwar sets and everyday wear rooted in Tamil craft.',
  alternates: { canonical: '/about' },
};

export default async function About() {
  const s = await getSettings();
  const values = [
    { k: 'silk' as const, t: 'Rooted in craft', d: 'Handpicked sarees, Chettinad checks and hand block prints chosen directly from weavers and makers we know.' },
    { k: 'heart' as const, t: 'Worn your way', d: 'Silhouettes that work for the office, a family lunch or a wedding. Tradition, worn lightly.' },
    { k: 'exchange' as const, t: 'Honest and easy', d: 'Fair prices, clear sizing and a 7-day exchange if something isn’t quite right.' },
  ];
  return (
    <>
      <section className="border-b border-line">
        <div className="container-x grid items-center gap-12 py-14 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <p className="font-tamil text-xl text-gold-deep">அவள் <span className="font-sans text-sm text-muted">means “her” in Tamil</span></p>
              <span className="kicker text-berry">the essence of her</span>
            </div>
            <h1 className="t-hero mt-4 text-green">A boutique named after her</h1>
            <Reveal delay={0.1}>
              <div className="mt-8 max-w-[60ch] space-y-4 font-display text-[1.15rem] leading-[1.65] text-ink/85 md:text-[1.22rem]">
                {(s.story || '').split(/\n\s*\n/).filter(Boolean).map((para, i) => (
                  <p key={i} className={i === 0 ? 'text-[1.35rem] font-semibold text-green md:text-[1.45rem]' : ''}>
                    {para.trim()}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>
          <div className="relative mx-auto w-[86%] max-w-md pt-6 lg:col-span-5 lg:col-start-8 lg:w-full">
            <div className="arch pointer-events-none absolute inset-x-0 bottom-0 top-6 translate-x-3.5 -translate-y-3.5 border border-gold" />
            <div className="arch relative aspect-[10/13] overflow-hidden"><Figure look="saree" className="h-full w-full" /></div>
          </div>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <h2 className="t-h2 max-w-xl text-green">What we stand for</h2>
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

      <section className="bg-green text-ivory">
        <div className="container-x grid items-center gap-12 py-20 lg:grid-cols-12">
          <div className="mx-auto w-full max-w-md lg:col-span-5">
            <GardenScene />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="t-h2">Come say vanakkam</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ivory/80">Visit us in {s.address || 'Coimbatore'}, or message us for a video walkthrough of any piece before you buy.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/shop" className="btn btn-light">Explore the boutique <span className="arrow" aria-hidden>→</span></Link>
              {s.whatsapp && <a href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noreferrer" className="btn btn-ghost !text-ivory ![box-shadow:inset_0_0_0_1px_rgba(247,242,232,.5)] hover:!text-ink before:!bg-ivory">Message on WhatsApp</a>}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
