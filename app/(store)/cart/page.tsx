import { getSettings } from '@/lib/store';
import { CartView } from '@/components/store/CartView';

export const metadata = { title: 'Your bag' };

export default async function CartPage() {
  const s = await getSettings();
  return <CartView shippingFee={Number(s.shipping_fee || 0)} freeMin={Number(s.free_shipping_min || 0)} />;
}
