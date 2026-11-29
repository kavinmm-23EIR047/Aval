import Link from 'next/link';
import { Newsletter } from './Newsletter';
import { Wordmark } from '../illustrations/Wordmark';
import { BotanicalSprig } from '../illustrations/Botanicals';
import type { Settings } from '@/lib/store';

export function Footer({ s, categories }: { s: Settings; categories: { name: string; slug: string }[] }) {
  return (
    <footer className="relative overflow-hidden bg-green text-ivory">
      <BotanicalSprig className="pointer-events-none absolute -right-8 bottom-12 hidden w-48 md:block" />
      <BotanicalSprig flip className="pointer-events-none absolute -left-8 bottom-12 hidden w-40 md:block" petal="#D46BAE" />
      <div className="container-x pt-20">
        <div className="grid gap-12 border-b border-ivory/15 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="t-h2 max-w-md">New drops and festive edits, first.</h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/70">One thoughtful email a month. Early access to new collections, no spam.</p>
            <div className="mt-7 max-w-md"><Newsletter dark /></div>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
            <FooterCol title="Shop">
              {categories.slice(0, 7).map((c) => <li key={c.slug}><Link className="link-u" href={`/shop?category=${c.slug}`}>{c.name}</Link></li>)}
            </FooterCol>
            <FooterCol title="Help">
              <li><Link className="link-u" href="/track">Track an order</Link></li>
              <li><Link className="link-u" href="/account">My account</Link></li>
              <li><Link className="link-u" href="/wishlist">Wishlist</Link></li>
              <li><Link className="link-u" href="/about">Our story</Link></li>
            </FooterCol>
            <FooterCol title="Visit & contact">
              {s.address && <li className="text-ivory/70">{s.address}</li>}
              {s.contact_phone && <li><a className="link-u" href={`tel:${s.contact_phone.replace(/\s/g, '')}`}>{s.contact_phone}</a></li>}
              {s.contact_email && <li><a className="link-u break-all" href={`mailto:${s.contact_email}`}>{s.contact_email}</a></li>}
              {s.whatsapp && <li><a className="link-u" href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a></li>}
              {s.instagram && <li><a className="link-u" href={s.instagram} target="_blank" rel="noreferrer">Instagram</a></li>}
            </FooterCol>
          </div>
        </div>

        {/* giant wordmark: letters rise and the periwinkle blooms each time it scrolls into view */}
        <div className="pointer-events-none flex justify-center overflow-hidden pb-4 pt-[9vw] 2xl:pt-32">
          <Wordmark replay size="min(24vw, 21rem)" />
        </div>
        <div className="flex flex-col items-center justify-between gap-2 border-t border-ivory/15 py-6 text-xs text-ivory/60 sm:flex-row">
          <p>© {new Date().getFullYear()} {s.store_name}. All rights reserved.</p>
          <p>{s.tagline}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-4 text-sm font-semibold text-gold">{title}</p>
      <ul className="space-y-2.5 text-sm text-ivory/85">{children}</ul>
    </div>
  );
}
