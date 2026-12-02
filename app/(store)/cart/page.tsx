import { STORE_SETTINGS } from '@/lib/catalog';
import { CartView } from '@/components/store/CartView';

export const metadata = { title: 'Your bag' };

export default function CartPage() {
  return <CartView shippingFee={Number(STORE_SETTINGS.shipping_fee || 0)} freeMin={Number(STORE_SETTINGS.free_shipping_min || 0)} />;
}
