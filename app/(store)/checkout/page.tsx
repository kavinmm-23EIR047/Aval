import { STORE_SETTINGS } from '@/lib/catalog';
import { CheckoutForm } from '@/components/store/CheckoutForm';

export const metadata = { title: 'Checkout' };

export default function CheckoutPage() {
  return (
    <CheckoutForm
      shippingFee={Number(STORE_SETTINGS.shipping_fee || 0)}
      freeMin={Number(STORE_SETTINGS.free_shipping_min || 0)}
      cod={STORE_SETTINGS.cod_enabled === '1'}
      online={STORE_SETTINGS.online_enabled === '1'}
    />
  );
}
