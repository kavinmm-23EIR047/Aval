import { prisma } from '@/lib/prisma';
import { getSettings } from '@/lib/store';
import { CartProvider } from '@/components/store/CartProvider';
import { Header } from '@/components/store/Header';
import { CartDrawer } from '@/components/store/CartDrawer';
import { Footer } from '@/components/store/Footer';
import { IntroLoader } from '@/components/store/IntroLoader';

export const dynamic = 'force-dynamic';

export default async function StoreLayout({ children }: { children: React.ReactNode }) {
  const [s, categories] = await Promise.all([
    getSettings(),
    prisma.category.findMany({ where: { active: true }, orderBy: { sortOrder: 'asc' }, select: { name: true, slug: true } }),
  ]);
  return (
    <CartProvider>
      <IntroLoader />
      <Header categories={categories} announcement={s.announcement || ''} />
      <main className="min-h-[60vh]">{children}</main>
      <Footer s={s} categories={categories} />
      <CartDrawer freeShippingMin={Number(s.free_shipping_min || 0)} />
    </CartProvider>
  );
}
