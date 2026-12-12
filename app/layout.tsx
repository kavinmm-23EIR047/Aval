import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';

// Fonts ship with the site (no download from Google at build time, which failed at random).
// Manrope for all text; Playfair Display draws the “ava” of the logo; Noto Serif Tamil draws “ள” and அவள்.
const manrope = localFont({ src: './fonts/manrope-latin.woff2', weight: '400 700', variable: '--font-manrope', display: 'swap', fallback: ['system-ui', 'sans-serif'] });
const playfair = localFont({ src: './fonts/playfair-latin.woff2', weight: '700 800', variable: '--font-playfair', display: 'swap', fallback: ['Georgia', 'serif'] });
const tamil = localFont({ src: './fonts/noto-serif-tamil.woff2', weight: '400 700', variable: '--font-tamil-serif', display: 'swap', fallback: ['serif'] });

export const metadata: Metadata = {
  title: { default: 'Aval Boutiques, Coimbatore — the essence of her', template: '%s · Aval Boutiques' },
  description: 'Aval — from the Tamil word for “her”. Kurtis, co-ords, salwar sets, sarees, salwar fabrics and night wear, handpicked in Coimbatore.',
  icons: { icon: '/assets/logo.png' },
};

export const viewport: Viewport = { themeColor: '#F9F6ED' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${playfair.variable} ${tamil.variable}`}>
      <body>{children}</body>
    </html>
  );
}
