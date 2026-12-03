import Link from 'next/link';
import { Newsletter } from './Newsletter';
import { Wordmark } from '../illustrations/Wordmark';
import { STORE_SETTINGS } from '@/lib/catalog';

export function Footer({ s, categories }: { s: typeof STORE_SETTINGS; categories: { name: string; slug: string }[] }) {
  return (
    <footer className="relative overflow-hidden bg-gold text-ink">
      <div className="container-x pt-12">
        <div className="grid gap-8 border-b border-ink/15 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Wordmark replay tone="light" size={44} />
            <h2 className="mt-4 text-xl font-semibold text-ink">New drops and seasonal edits.</h2>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink/80">Early access to new collections.</p>
            <div className="mt-5 max-w-sm"><Newsletter /></div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:col-start-6">
            <FooterCol title="Shop" twoCol>
              {categories.slice(0, 9).map((c) => (
                <li key={c.slug}><Link className="link-u hover:text-berry" href={`/shop?category=${c.slug}`}>{c.name}</Link></li>
              ))}
            </FooterCol>
            <FooterCol title="Help">
              <li><Link className="link-u hover:text-berry" href="/track">Track order</Link></li>
              <li><Link className="link-u hover:text-berry" href="/account">Account</Link></li>
              <li><Link className="link-u hover:text-berry" href="/wishlist">Wishlist</Link></li>
              <li><Link className="link-u hover:text-berry" href="/about">About us</Link></li>
            </FooterCol>
            <FooterCol title="Visit & contact">
              {s.address && <li className="text-ink/80">{s.address}</li>}
              {s.contact_phone && <li><a className="link-u hover:text-berry" href={`tel:${s.contact_phone.replace(/\s/g, '')}`}>{s.contact_phone}</a></li>}
              {s.contact_email && <li><a className="link-u break-all hover:text-berry" href={`mailto:${s.contact_email}`}>{s.contact_email}</a></li>}
              {s.whatsapp && <li><a className="link-u hover:text-berry" href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a></li>}
              {s.instagram && <li><a className="link-u hover:text-berry" href={s.instagram} target="_blank" rel="noreferrer">Instagram</a></li>}
            </FooterCol>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 py-5 text-xs text-ink/80 sm:flex-row">
          <p>© {new Date().getFullYear()} {s.store_name}. All rights reserved.</p>
          <p>{s.tagline}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children, twoCol = false }: { title: string; children: React.ReactNode; twoCol?: boolean }) {
  return (
    <div>
      <p className="mb-3 text-sm font-semibold text-vanilla">{title}</p>
      <ul className={twoCol ? 'grid grid-cols-1 gap-x-4 gap-y-2 text-sm text-ink/90 xl:grid-cols-2' : 'space-y-2 text-sm text-ink/90'}>
        {children}
      </ul>
    </div>
  );
}
