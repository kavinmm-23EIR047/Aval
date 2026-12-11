import Link from 'next/link';

export type LegalSection = { h: string; p: (string | React.ReactNode)[] };

/** Plain, readable layout for policy pages. */
export function LegalPage({ title, updated, intro, sections }: { title: string; updated: string; intro: string; sections: LegalSection[] }) {
  return (
    <article className="container-x max-w-3xl py-14 md:py-20">
      <nav className="text-[13px] text-muted" aria-label="Breadcrumb"><Link href="/" className="hover:text-pink">Home</Link><span className="mx-2">/</span>{title}</nav>
      <span className="kicker mt-8 text-berry">Last updated {updated}</span>
      <h1 className="t-h2 mt-2 text-green">{title}</h1>
      <p className="mt-5 text-[1.05rem] leading-[1.75] text-ink/80">{intro}</p>
      <div className="mt-10 space-y-9 border-t border-line pt-9">
        {sections.map((s, i) => (
          <section key={s.h}>
            <h2 className="flex items-baseline gap-3 text-xl font-semibold tracking-[-0.01em] text-ink">
              <span className="text-sm tabular-nums text-gold-deep">{String(i + 1).padStart(2, '0')}</span>{s.h}
            </h2>
            <div className="mt-3 space-y-3 pl-8 text-[0.98rem] leading-[1.75] text-ink/80">{s.p.map((x, k) => <p key={k}>{x}</p>)}</div>
          </section>
        ))}
      </div>
    </article>
  );
}
