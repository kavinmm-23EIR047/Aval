import type { Metadata, Viewport } from 'next';
import { Manrope, Playfair_Display, Noto_Serif_Tamil } from 'next/font/google';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
});
// Preserved exclusively for the "avaள" brand wordmark
const playfair = Playfair_Display({ subsets: ['latin'], weight: ['700', '800'], variable: '--font-playfair' });
const tamil = Noto_Serif_Tamil({ subsets: ['tamil'], weight: ['400', '600', '700'], variable: '--font-tamil-serif' });

export const metadata: Metadata = {
  title: { default: 'Aval Boutique', template: '%s · Aval Boutique' },
  description: 'Designer kurtis, cotton sets, maxi dresses, and ethnic wear crafted for everyday elegance.',
  icons: { icon: '/assets/logo.png' },
};

export const viewport: Viewport = { themeColor: '#F9F6ED' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${playfair.variable} ${tamil.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
