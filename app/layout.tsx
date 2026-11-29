import type { Metadata, Viewport } from 'next';
import { Bodoni_Moda, Great_Vibes, Manrope, Playfair_Display, Noto_Serif_Tamil } from 'next/font/google';
import './globals.css';

// Bodoni Moda echoes the high-contrast letterforms of the Aval logo; Great Vibes adds the signature script accent; Manrope keeps UI text clean.
const bodoni = Bodoni_Moda({ subsets: ['latin'], weight: ['400', '500', '600', '700'], style: ['normal', 'italic'], variable: '--font-bodoni' });
const script = Great_Vibes({ subsets: ['latin'], weight: ['400'], variable: '--font-script' });
const manrope = Manrope({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-manrope' });
const playfair = Playfair_Display({ subsets: ['latin'], weight: ['700', '800'], variable: '--font-playfair' });
const tamil = Noto_Serif_Tamil({ subsets: ['tamil'], weight: ['400', '600', '700'], variable: '--font-tamil-serif' });

export const metadata: Metadata = {
  title: { default: 'Aval Boutique — the essence of her', template: '%s · Aval Boutique' },
  description: 'Aval — from the Tamil word for “her”. Kanchipuram silks, kurtas, lehengas and festive wear, handpicked in Coimbatore.',
  icons: { icon: '/assets/logo.png' },
};

export const viewport: Viewport = { themeColor: '#F7F2E8' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bodoni.variable} ${script.variable} ${manrope.variable} ${playfair.variable} ${tamil.variable}`}>
      <body>{children}</body>
    </html>
  );
}
