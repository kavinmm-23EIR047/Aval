import type { Metadata } from 'next';
import { NOINDEX_ROBOTS } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Wishlist',
  robots: NOINDEX_ROBOTS,
};

export default function WishlistLayout({ children }: { children: React.ReactNode }) {
  return children;
}
