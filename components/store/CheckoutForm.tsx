'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from './CartProvider';
import { inr } from '@/lib/format';
import { evaluateCouponClient } from '@/lib/catalog';
import { getDemoUser, saveDemoOrder } from '@/lib/client-store';
import { EmptyMark } from '../illustrations/Icons';

const STATES = ['Andaman and Nicobar Islands', 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chandigarh', 'Chhattisgarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jammu and Kashmir', 'Jharkhand', 'Karnataka', 'Kerala', 'Ladakh', 'Lakshadweep', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Puducherry', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'];

export function CheckoutForm({ shippingFee, freeMin, cod, online }: { shippingFee: number; freeMin: number; cod: boolean; online: boolean }) {
  const { items, subtotal, clear, ready } = useCart();
  const router = useRouter();
  const [f, setF] = useState({ name: '', email: '', phone: '', address: '', city: '', state: 'Tamil Nadu', pincode: '', notes: '' });
  const [pay, setPay] = useState<'cod' | 'online'>(cod ? 'cod' : 'online');
  const [code, setCode] = useState('');
  const [coupon, setCoupon] = useState<{ code: string; discount: number; description: string } | null>(null);
  const [couponErr, setCouponErr] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const u = getDemoUser();
    if (u) setF((prev) => ({ ...prev, name: prev.name || u.name, email: prev.email || u.email, phone: prev.phone || u.phone }));
  }, []);

  useEffect(() => {
    if (!coupon) return;
    const res = evaluateCouponClient(coupon.code, subtotal);
    if (res.coupon) setCoupon({ code: res.coupon.code, discount: res.coupon.discount, description: res.coupon.description });
    else { setCoupon(null); setCouponErr(res.error || ''); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subtotal]);

  const discount = coupon?.discount || 0;
  const shipping = freeMin > 0 && subtotal - discount >= freeMin ? 0 : shippingFee;
  const total = subtotal - discount + shipping;
  const up = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  function applyCoupon(e?: React.FormEvent) {
    e?.preventDefault();
    setCouponErr('');
    const res = evaluateCouponClient(code, subtotal);
    if (res.coupon) {
      setCoupon({ code: res.coupon.code, discount: res.coupon.discount, description: res.coupon.description });
      setCode('');
    } else {
      setCouponErr(res.error || 'Invalid coupon.');
    }
  }

  function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const orderNo = `AV${Math.floor(100000 + Math.random() * 899999)}`;
    saveDemoOrder({
      orderNo,
      name: f.name.trim(),
      email: f.email.trim().toLowerCase(),
      phone: f.phone.trim(),
      address: f.address.trim(),
      city: f.city.trim(),
      state: f.state,
      pincode: f.pincode.trim(),
      items: items.map((i) => ({ name: i.name, slug: i.slug, image: i.image, size: i.size, price: i.price, qty: i.qty })),
      subtotal,
      discount,
      couponCode: coupon?.code || '',
      shipping,
      total,
      paymentMethod: pay,
      status: 'placed',
      createdAt: new Date().toISOString(),
    });
    clear();
    router.push(`/order/${orderNo}?email=${encodeURIComponent(f.email.trim())}&new=1`);
  }

  if (!ready) return <div className="min-h-[50vh]" />;
  if (!items.length && !busy) {
    return (
      <div className="container-x flex flex-col items-center py-24 text-center">
        <EmptyMark />
        <h1 className="section-title mt-6">Your bag is empty</h1>
        <Link href="/shop" className="btn mt-8">Explore collection</Link>
      </div>
    );
  }

  return (
    <div className="container-x py-12">
      <div className="mb-8 border-b border-line pb-8">
        <h1 className="t-h2 text-ink">Checkout</h1>
        <p className="mt-3 text-sm text-muted">Have an account? <Link href="/account?next=/checkout" className="text-pink-deep underline underline-offset-4">Sign in</Link> to track orders.</p>
      </div>

      <form onSubmit={placeOrder} className="grid gap-10 lg:grid-cols-[1fr_400px]">
        <div className="space-y-8">
          <fieldset className="card p-6 md:p-8">
            <legend className="sr-only">Contact</legend>
            <h2 className="mb-5 flex items-center gap-3 text-2xl"><Step n={1} />Contact</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name"><input className="input" required value={f.name} onChange={up('name')} autoComplete="name" /></Field>
              <Field label="Phone"><input className="input" required value={f.phone} onChange={up('phone')} inputMode="tel" autoComplete="tel" pattern="[0-9+\s-]{10,15}" /></Field>
              <Field label="Email" className="sm:col-span-2"><input className="input" type="email" required value={f.email} onChange={up('email')} autoComplete="email" /></Field>
            </div>
          </fieldset>

          <fieldset className="card p-6 md:p-8">
            <legend className="sr-only">Delivery address</legend>
            <h2 className="mb-5 flex items-center gap-3 text-2xl"><Step n={2} />Delivery address</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="House, street, area" className="sm:col-span-2"><textarea className="input min-h-24" required value={f.address} onChange={up('address')} autoComplete="street-address" /></Field>
              <Field label="City"><input className="input" required value={f.city} onChange={up('city')} autoComplete="address-level2" /></Field>
              <Field label="Pincode"><input className="input" required value={f.pincode} onChange={up('pincode')} inputMode="numeric" pattern="\d{6}" maxLength={6} autoComplete="postal-code" /></Field>
              <Field label="State" className="sm:col-span-2">
                <select className="input" value={f.state} onChange={up('state')}>{STATES.map((s) => <option key={s}>{s}</option>)}</select>
              </Field>
              <Field label="Order notes (optional)" className="sm:col-span-2"><input className="input" value={f.notes} onChange={up('notes')} placeholder="Gift wrap, delivery instructions…" /></Field>
            </div>
          </fieldset>

          <fieldset className="card p-6 md:p-8">
            <legend className="sr-only">Payment</legend>
            <h2 className="mb-5 flex items-center gap-3 text-2xl"><Step n={3} />Payment</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {cod && <PayOption on={pay === 'cod'} onClick={() => setPay('cod')} title="Cash on delivery" sub="Pay when your parcel arrives" />}
              {online && <PayOption on={pay === 'online'} onClick={() => setPay('online')} title="UPI / Card" sub="Secure payment link" />}
            </div>
          </fieldset>
        </div>

        <aside className="card h-fit p-6 lg:sticky lg:top-28">
          <h2 className="text-2xl">Your order</h2>
          <ul className="mt-4 max-h-72 space-y-3 overflow-y-auto pr-1">
            {items.map((i) => (
              <li key={i.productId + i.size} className="flex items-center gap-3">
                <div className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={i.image} alt="" className="h-16 w-13 rounded-xs object-cover" style={{ width: 52 }} />
                  <span className="absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-ink text-[10px] text-vanilla">{i.qty}</span>
                </div>
                <div className="flex-1 text-sm"><p className="font-medium leading-tight">{i.name}</p>{i.size && <p className="text-xs text-muted">{i.size}</p>}</div>
                <p className="text-sm">{inr(i.price * i.qty)}</p>
              </li>
            ))}
          </ul>

          <div className="mt-5 border-t border-line pt-5">
            {coupon ? (
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex items-center justify-between rounded-none border-2 border-dashed border-gold bg-gold/10 px-4 py-3">
                <div><p className="font-mono text-sm font-semibold tracking-widest">{coupon.code}</p><p className="text-xs text-muted">{coupon.description}</p></div>
                <button type="button" onClick={() => setCoupon(null)} className="text-xs text-pink-deep">Remove</button>
              </motion.div>
            ) : (
              <div className="flex gap-2">
                <input className="input !py-2.5 uppercase" placeholder="Coupon code" value={code} onChange={(e) => setCode(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); applyCoupon(); } }} aria-label="Coupon code" />
                <button type="button" onClick={() => applyCoupon()} className="btn btn-ghost !px-5 !py-2.5" disabled={!code.trim()}>Apply</button>
              </div>
            )}
            <AnimatePresence>{couponErr && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-2 text-xs text-pink-deep">{couponErr}</motion.p>}</AnimatePresence>
          </div>

          <dl className="mt-5 space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd>{inr(subtotal)}</dd></div>
            {discount > 0 && <div className="flex justify-between text-ink"><dt>Discount</dt><dd>−{inr(discount)}</dd></div>}
            <div className="flex justify-between"><dt className="text-muted">Shipping</dt><dd>{shipping ? inr(shipping) : 'Free'}</dd></div>
          </dl>
          <div className="mt-4 flex justify-between border-t border-line pt-4 font-display text-3xl"><span>Total</span><motion.span key={total} initial={{ y: -6, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>{inr(total)}</motion.span></div>

          <button className="btn mt-6 w-full" disabled={busy}>{busy ? 'Placing your order…' : `Place order · ${inr(total)}`}</button>
        </aside>
      </form>
    </div>
  );
}

const Step = ({ n }: { n: number }) => <span className="grid h-8 w-8 place-items-center rounded-full bg-gold font-sans text-sm font-semibold text-ink">{n}</span>;
const Field = ({ label, children, className = '' }: { label: string; children: React.ReactNode; className?: string }) => (
  <label className={className}><span className="label">{label}</span>{children}</label>
);
const PayOption = ({ on, onClick, title, sub }: { on: boolean; onClick: () => void; title: string; sub: string }) => (
  <button type="button" onClick={onClick} aria-pressed={on}
    className={`flex items-center gap-3 rounded-none border-2 p-4 text-left transition ${on ? 'border-pink-deep bg-blush/60' : 'border-line hover:border-pink'}`}>
    <span className={`grid h-5 w-5 place-items-center rounded-full border-2 ${on ? 'border-pink-deep' : 'border-line'}`}>{on && <motion.span layoutId="pay-dot" className="h-2.5 w-2.5 rounded-full bg-pink-deep" />}</span>
    <span><span className="block font-medium">{title}</span><span className="text-xs text-muted">{sub}</span></span>
  </button>
);
