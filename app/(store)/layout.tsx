import { CATEGORIES, STORE_SETTINGS } from '@/lib/catalog';
import { CartProvider } from '@/components/store/CartProvider';
import { Header } from '@/components/store/Header';
import { CartDrawer } from '@/components/store/CartDrawer';
import { Footer } from '@/components/store/Footer';
import { IntroLoader } from '@/components/store/IntroLoader';

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  const categories = CATEGORIES.filter((c) => c.active).map((c) => ({ name: c.name, slug: c.slug }));
  return (
    <CartProvider>
      <IntroLoader />
      <Header categories={categories} announcement={STORE_SETTINGS.announcement} />
      <main className="min-h-[60vh]">{children}</main>
      <Footer s={STORE_SETTINGS} categories={categories} />
      <CartDrawer freeShippingMin={Number(STORE_SETTINGS.free_shipping_min || 0)} />
    </CartProvider>
  );
}
