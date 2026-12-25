import { getSettings } from '@/lib/store';
import { contactInfo } from '@/lib/contact';
import { LandingHeader } from '@/components/landing/LandingHeader';
import { LandingFooter } from '@/components/landing/LandingFooter';
import { FloatingWhatsApp, ScrollProgress } from '@/components/landing/Motion';

export const dynamic = 'force-dynamic';

export default async function LandingLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();
  const c = contactInfo(s);
  return (
    <>
      {/* The central hero artwork is the first meaningful visual on this page. */}
      <link rel="preload" as="image" href="/assets/illustrations/hero-team-base.jpg" fetchPriority="high" />
      <link rel="preload" as="image" href="/assets/aval-logo-letters.png" fetchPriority="high" />
      <div id="top">
        <ScrollProgress />
        <LandingHeader whatsappUrl={c.whatsappUrl()} tel={c.phones[0] ? c.tel(c.phones[0]) : ''} instagramUrl={c.instagramUrl} address={c.address} />
        <main>{children}</main>
        <FloatingWhatsApp href={c.whatsappUrl()} />
        <LandingFooter name={s.store_name || 'Aval Boutiques'} tagline={s.tagline || 'the essence of her'} tel={c.tel} gstin={s.gstin || ''}
          info={{ phones: c.phones, email: c.email, supportEmail: c.supportEmail, address: c.address, instagramUrl: c.instagramUrl, handle: c.handle, waUrl: c.whatsappUrl(), mapsUrl: c.mapsUrl }} />
      </div>
    </>
  );
}
