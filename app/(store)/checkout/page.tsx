import { getUser } from '@/lib/auth';
import { getSettings } from '@/lib/store';
import { CheckoutForm } from '@/components/store/CheckoutForm';

export const metadata = { title: 'Checkout' };

export default async function CheckoutPage() {
  const [s, user] = await Promise.all([getSettings(), getUser()]);
  return (
    <CheckoutForm
      user={user ? { name: user.name, email: user.email, phone: user.phone } : null}
      shippingFee={Number(s.shipping_fee || 0)}
      freeMin={Number(s.free_shipping_min || 0)}
      cod={s.cod_enabled === '1'}
      online={s.online_enabled === '1'}
    />
  );
}
