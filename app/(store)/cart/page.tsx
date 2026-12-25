import { getSettings } from '@/lib/store';
import { CartView } from '@/components/store/CartView';
import { NOINDEX_ROBOTS } from '@/lib/seo';

export const metadata = { title: 'Your bag', robots: NOINDEX_ROBOTS };

export default async function CartPage() {
  const s = await getSettings();
  return <CartView shippingFee={Number(s.shipping_fee || 0)} freeMin={Number(s.free_shipping_min || 0)} />;
}
