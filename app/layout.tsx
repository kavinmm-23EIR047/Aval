import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { getSiteUrl, SITE_DESCRIPTION, SITE_NAME, SITE_OG_IMAGE, SITE_TITLE } from '@/lib/seo';
import './globals.css';

// Fonts ship with the site (no download from Google at build time, which failed at random).
// Manrope for all text; Playfair Display draws the “ava” of the logo; Noto Serif Tamil draws “ள” and அவள்.
const manrope = localFont({ src: './fonts/manrope-latin.woff2', weight: '400 700', variable: '--font-manrope', display: 'swap', fallback: ['system-ui', 'sans-serif'] });
const playfair = localFont({ src: './fonts/playfair-latin.woff2', weight: '700 800', variable: '--font-playfair', display: 'swap', fallback: ['Georgia', 'serif'] });
const tamil = localFont({ src: './fonts/noto-serif-tamil.woff2', weight: '400 700', variable: '--font-tamil-serif', display: 'swap', fallback: ['serif'] });

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: { default: SITE_TITLE, template: `%s · ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    'Aval Boutiques',
    'Aval Fashion Coimbatore',
    'women boutique Coimbatore',
    'kurtis Coimbatore',
    'sarees Coimbatore',
    'salwar sets Coimbatore',
    'co-ord sets Coimbatore',
    'salwar fabrics',
    'night wear women',
    'Tamil Nadu ethnic wear',
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: SITE_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME}, Coimbatore — ${SITE_DESCRIPTION}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [SITE_OG_IMAGE],
  },
  icons: {
    icon: [
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/favicon-48x48.png',
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/manifest.webmanifest',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = { themeColor: '#F9F6ED' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${playfair.variable} ${tamil.variable}`}>
      <body>{children}</body>
    </html>
  );
}
