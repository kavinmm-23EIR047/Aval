'use client';
import Link from 'next/link';
import { Suspense, use, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { fmtDate, inr, ORDER_STATUSES } from '@/lib/format';
import { getDemoOrders, type DemoOrder } from '@/lib/client-store';
import { OrderCelebration } from '@/components/store/OrderCelebration';
import { TrackForm } from '@/components/store/TrackForm';

function OrderContent({ orderNo }: { orderNo: string }) {
  const sp = useSearchParams();
  const [ready, setReady] = useState(false);
  const [order, setOrder] = useState<DemoOrder | null>(null);

  const emailParam = sp.get('email')?.toLowerCase();
  const isNew = sp.get('new');

  useEffect(() => {
    const match = getDemoOrders().find((o) => o.orderNo === orderNo.toUpperCase());
    setOrder(match || null);
    setReady(true);
  }, [orderNo]);

  if (!ready) return <div className="min-h-[60vh]" />;

  const allowed = order && (!emailParam || emailParam === order.email.toLowerCase());
  if (!order || !allowed) {
    return (
      <div className="container-x max-w-lg py-20 text-center">
        <h1 className="section-title">Find your order</h1>
        <p className="mt-2 text-muted">Enter your order number and the email you used at checkout.</p>
        <div className="mt-8 text-left"><TrackForm defaultOrderNo={orderNo} error={emailParam ? 'We couldn’t find an order with those details.' : ''} /></div>
      </div>
    );
  }

  const steps = ORDER_STATUSES.filter((s) => s !== 'cancelled');
  const reached = steps.indexOf(order.status as (typeof steps)[number]);

  return (
    <div className="container-x max-w-4xl py-12">
      {isNew && <OrderCelebration name={order.name.split(' ')[0]} />}
      <div className="text-center">
        <p className="eyebrow">Order {order.orderNo}</p>
        <h1 className="section-title mt-2">{isNew ? 'Thank you for your order' : 'Order details'}</h1>
        <p className="mt-2 text-sm text-muted">Placed on {fmtDate(order.createdAt)} · {order.paymentMethod === 'cod' ? 'Cash on delivery' : 'UPI / Card'}</p>
      </div>

      <div className="card mt-10 p-6 md:p-8">
        {order.status === 'cancelled' ? (
          <p className="text-center font-display text-2xl text-pink-deep">This order was cancelled.</p>
        ) : (
          <ol className="grid grid-cols-5 gap-2">
            {steps.map((s, i) => (
              <li key={s} className="flex flex-col items-center text-center">
                <span className={`grid h-9 w-9 place-items-center rounded-full text-sm ${i <= reached ? 'bg-gold text-ink' : 'bg-sandal text-muted'}`}>{i <= reached ? '✓' : i + 1}</span>
                <span className={`mt-2 text-xs capitalize ${i <= reached ? 'text-ink' : 'text-muted'}`}>{s}</span>
              </li>
            ))}
          </ol>
        )}
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-[1fr_300px]">
        <ul className="card divide-y divide-line p-2">
          {order.items.map((it, i) => (
            <li key={i} className="flex items-center gap-4 p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={it.image} alt="" className="h-20 w-16 rounded-xs object-cover" />
              <div className="flex-1">
                <Link href={`/product/${it.slug}`} className="font-display text-xl hover:text-pink-deep">{it.name}</Link>
                <p className="text-xs text-muted">{it.size && `Size ${it.size} · `}Qty {it.qty}</p>
              </div>
              <p>{inr(it.price * it.qty)}</p>
            </li>
          ))}
        </ul>
        <div className="space-y-6">
          <div className="card p-6 text-sm">
            <dl className="space-y-2">
              <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd>{inr(order.subtotal)}</dd></div>
              {order.discount > 0 && <div className="flex justify-between text-ink"><dt>Discount {order.couponCode && `(${order.couponCode})`}</dt><dd>−{inr(order.discount)}</dd></div>}
              <div className="flex justify-between"><dt className="text-muted">Shipping</dt><dd>{order.shipping ? inr(order.shipping) : 'Free'}</dd></div>
            </dl>
            <div className="mt-3 flex justify-between border-t border-line pt-3 font-display text-2xl"><span>Total</span><span>{inr(order.total)}</span></div>
          </div>
          <div className="card p-6 text-sm leading-relaxed">
            <p className="eyebrow mb-2">Delivering to</p>
            <p className="font-medium">{order.name}</p>
            <p className="text-muted">{order.address}<br />{order.city}, {order.state} {order.pincode}<br />{order.phone}</p>
          </div>
        </div>
      </div>
      <div className="mt-10 text-center"><Link href="/shop" className="btn">Continue shopping</Link></div>
    </div>
  );
}

export default function OrderPage({ params }: { params: Promise<{ orderNo: string }> }) {
  const { orderNo } = use(params);
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <OrderContent orderNo={orderNo} />
    </Suspense>
  );
}
