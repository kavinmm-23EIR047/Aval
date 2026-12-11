import Link from 'next/link';
import { KolamDivider, Periwinkle } from '../illustrations/Botanicals';

/** Consistent inner-page header: breadcrumb, title, optional intro, thin rule. */
export function PageHeader({ title, intro, crumbs = [], children }: { title: string; intro?: string; crumbs?: { href: string; label: string }[]; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="pointer-events-none absolute right-[4%] top-1/2 hidden -translate-y-1/2 items-end gap-2 md:flex" aria-hidden>
        <Periwinkle size={44} petal="#E58FB8" delay={0.5} />
        <Periwinkle size={92} delay={0.2} />
        <Periwinkle size={30} petal="#E6B95C" delay={0.8} />
      </div>
      <div className="container-x relative py-10 md:py-14">
        <nav className="text-[13px] text-muted" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-ink">Home</Link>
          {crumbs.map((c) => <span key={c.href}><span className="mx-2">/</span><Link href={c.href} className="hover:text-ink">{c.label}</Link></span>)}
        </nav>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="t-h2 text-green">{title}</h1>
            <KolamDivider className="mt-2 h-6" />
            {intro && <p className="t-lead mt-3 max-w-xl">{intro}</p>}
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}
