import { getSettings } from '@/lib/store';
import { contactInfo } from '@/lib/contact';
import { LegalPage } from '@/components/landing/LegalPage';

export const metadata = {
  title: 'Terms of Use',
  description: 'Terms of use for the Aval Boutiques, Coimbatore website, collections, enquiries and boutique purchases.',
  alternates: { canonical: '/terms' },
};

export default async function Terms() {
  const s = await getSettings();
  const c = contactInfo(s);
  const name = s.store_name || 'Aval Boutiques';
  return (
    <LegalPage
      title="Terms of Use"
      updated="11 December 2026"
      intro={`By using this website, you agree to these terms. They are short, and written to be easy to read.`}
      sections={[
        { h: 'About this website', p: [`This website shows the collections of ${name}, Coimbatore. It is for information. You cannot buy online here yet.`] },
        { h: 'Products and prices', p: [
          'Pictures on this site are illustrations of our styles. Real pieces can differ in colour, print and detail.',
          'Stock, prices and availability change often. Please confirm with us on WhatsApp, by phone or at the boutique before you decide.',
        ] },
        { h: 'Buying from us', p: ['Purchases happen at the boutique or directly with us. Payment, exchange and alteration terms are explained to you at that time, and are written on your bill.'] },
        { h: 'Enquiries', p: ['The enquiry form opens WhatsApp with your message. Sending it is your choice. We try to reply quickly, but cannot promise a reply time.'] },
        { h: 'Our content', p: [`The name ${name}, the Aval logo, the illustrations and the text on this website belong to ${name}. Please do not copy or reuse them without our written permission.`] },
        { h: 'Links to other sites', p: ['We link to WhatsApp, Instagram and Google Maps. We are not responsible for those services or their content.'] },
        { h: 'Using the site fairly', p: ['Please do not misuse this website, try to break it, or use it for anything unlawful.'] },
        { h: 'Limits', p: ['We take care to keep this website correct and working, but we cannot promise it will always be error-free or available.'] },
        { h: 'Law', p: ['These terms follow the laws of India. Any disputes will be handled by the courts in Coimbatore, Tamil Nadu.'] },
        { h: 'Contact', p: [[name, c.address, s.gstin && `GSTIN ${s.gstin}`, c.email].filter(Boolean).join(' · ')] },
      ]}
    />
  );
}
