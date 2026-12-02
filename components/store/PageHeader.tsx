import Link from 'next/link';
import { HairlineDivider } from '../illustrations/Botanicals';

/** Consistent inner-page header: breadcrumb, title, optional intro, animated hairline. */
export function PageHeader({ title, intro, crumbs = [], children }: { title: string; intro?: string; crumbs?: { href: string; label: string }[]; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="container-x relative py-10 md:py-14">
        <nav className="text-[13px] text-muted" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-ink">Home</Link>
          {crumbs.map((c) => <span key={c.href}><span className="mx-2">/</span><Link href={c.href} className="hover:text-ink">{c.label}</Link></span>)}
        </nav>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="t-h2 text-ink">{title}</h1>
            <HairlineDivider className="mt-3" />
            {intro && <p className="t-lead mt-3 max-w-xl">{intro}</p>}
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}
