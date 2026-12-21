import { getSettings } from '@/lib/store';
import { contactInfo } from '@/lib/contact';
import { LegalPage } from '@/components/landing/LegalPage';

export const metadata = {
  title: 'Privacy Policy',
  description: 'Read how Aval Boutiques, Coimbatore handles your personal information and privacy when you visit our website or contact us.',
  alternates: { canonical: '/privacy' },
};

export default async function Privacy() {
  const s = await getSettings();
  const c = contactInfo(s);
  const name = s.store_name || 'Aval Boutiques';
  return (
    <LegalPage
      title="Privacy Policy"
      updated="11 December 2026"
      intro={`${name} respects your privacy. This page explains, in plain words, what happens to your information when you use this website.`}
      sections={[
        { h: 'Who we are', p: [`${name} is a boutique in Coimbatore, Tamil Nadu.${c.address ? ` Our address is ${c.address}.` : ''}`] },
        { h: 'What we collect', p: [
          'This website does not have accounts, and it does not take payments.',
          'If you use the enquiry form, your name and message are not saved on this website. The form simply opens WhatsApp with your message ready. You choose whether to send it.',
          'When you message us on WhatsApp, call us or email us, we receive the details you share, such as your name, phone number and what you are looking for.',
        ] },
        { h: 'How we use it', p: [
          'Only to reply to you, help you choose a piece, and arrange a visit or a purchase.',
          'We do not sell your details. We do not share them with anyone, except when the law requires it.',
        ] },
        { h: 'Other services on this page', p: [
          'The map on this page is provided by Google Maps. Loading it lets Google see your visit, under Google’s own privacy policy.',
          'Links to WhatsApp and Instagram take you to those apps. Their own privacy policies apply there.',
        ] },
        { h: 'Cookies', p: ['We do not use advertising or tracking cookies. Your browser may store small settings that help the page work properly.'] },
        { h: 'How long we keep it', p: ['We keep your messages only as long as we need them to help you, or as long as the law asks us to keep billing records.'] },
        { h: 'Your choices', p: ['You can ask us to see, correct or delete the details you have shared with us. Just message or email us.'] },
        { h: 'Contact us', p: [[c.email && `Email: ${c.email}`, c.phones.length && `Phone: ${c.phones.join(', ')}`].filter(Boolean).join('. ') + '.'] },
        { h: 'Changes', p: ['If we change this policy, we will update this page and the date at the top.'] },
      ]}
    />
  );
}
