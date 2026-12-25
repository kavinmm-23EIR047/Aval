import Link from 'next/link';
import { Wordmark } from '../illustrations/Wordmark';
import { BotanicalSprig } from '../illustrations/Botanicals';

type Info = { phones: string[]; email: string; supportEmail?: string; address: string; instagramUrl: string; handle: string; waUrl: string; mapsUrl: string };

export function LandingFooter({ name, tagline, info, tel, gstin = '' }: { name: string; tagline: string; info: Info; tel: (p: string) => string; gstin?: string }) {
  const supportEmail = info.supportEmail || 'support@avalboutiques.com';
  return (
    <footer className="relative overflow-hidden border-t border-line bg-sandal text-ink">
      <BotanicalSprig className="pointer-events-none absolute -right-6 bottom-10 hidden w-28 opacity-90 md:block" />
      <div className="container-x pt-8 md:pt-10">
        <div className="grid grid-cols-2 gap-6 border-b border-gold/40 pb-7 sm:grid-cols-3 lg:grid-cols-5">
          <div>
            <p className="mb-2 text-sm font-semibold text-pink">Visit</p>
            {info.address && <a href={info.mapsUrl} target="_blank" rel="noreferrer" className="link-u text-sm leading-relaxed text-ink/90">{info.address}</a>}
            <p className="mt-2 text-xs leading-relaxed text-ink/85">
              Tue – Sun: 11:00 AM – 9:00 PM<br />
              Mon: 5:30 PM – 9:00 PM
            </p>
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold text-pink">Call</p>
            <ul className="space-y-1 text-sm text-ink/90">{info.phones.map((p) => <li key={p}><a className="link-u" href={tel(p)}>{p}</a></li>)}</ul>
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold text-pink">Connect</p>
            <ul className="space-y-1 text-sm text-ink/90">
              {info.email && <li><a className="link-u break-all" href={`mailto:${info.email}`}>{info.email}</a></li>}
              {info.waUrl && <li><a className="link-u" href={info.waUrl} target="_blank" rel="noreferrer">WhatsApp</a></li>}
            </ul>
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold text-pink">Follow</p>
            {info.instagramUrl && <a className="link-u text-sm text-ink/90" href={info.instagramUrl} target="_blank" rel="noreferrer">@{info.handle} on Instagram</a>}
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold text-pink">Support</p>
            <a className="link-u break-all text-sm text-ink/80" href={`mailto:${supportEmail}`}>{supportEmail}</a>
          </div>
        </div>
        <div className="pointer-events-none flex justify-center overflow-hidden py-5 md:py-6">
          <Wordmark replay size="min(14vw, 6.25rem)" />
        </div>
        <div className="flex flex-col gap-3 border-t border-gold/40 py-4 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {name}, Coimbatore.{gstin && <span className="ml-2 whitespace-nowrap">GSTIN {gstin}</span>}</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/privacy" className="link-u">Privacy Policy</Link>
            <Link href="/terms" className="link-u">Terms of Use</Link>
            {info.email && <a href={`mailto:${info.email}`} className="link-u">Contact</a>}
          </nav>
          <p className="text-muted">
            Developed by{' '}
            <a href="https://akwebflairtechnologies.in" target="_blank" rel="noreferrer" className="link-u font-semibold text-pink">AK Webflair Technologies</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
