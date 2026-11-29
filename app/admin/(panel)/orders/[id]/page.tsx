import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { fmtDate, inr } from '@/lib/format';
import { OrderStatusForm } from '@/components/admin/OrderStatusForm';
import { StatusBadge } from '@/components/admin/ui';

type Item = { name: string; slug: string; image: string; size: string; price: number; qty: number };

export default async function OrderDetail({ params }: { params: Promise<{ id: string }> }) {
  const o = await prisma.order.findUnique({ where: { id: Number((await params).id) }, include: { user: { select: { name: true, email: true } } } });
  if (!o) notFound();
  const items: Item[] = JSON.parse(o.items);

  return (
    <div className="mx-auto max-w-6xl">
      <Link href="/admin/orders" className="text-sm text-muted hover:text-ink">← All orders</Link>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <h1 className="text-5xl text-leaf">{o.orderNo}</h1>
        <StatusBadge status={o.status} />
      </div>
      <p className="mt-1 text-sm text-muted">Placed {fmtDate(o.createdAt)} at {o.createdAt.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}{o.user ? ` · registered customer` : ' · guest checkout'}</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <div className="card divide-y divide-line">
            {items.map((it, i) => (
              <div key={i} className="flex items-center gap-4 p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.image} alt="" className="h-20 w-16 rounded-xs object-cover ring-1 ring-line" />
                <div className="flex-1"><p className="font-medium">{it.name}</p><p className="text-xs text-muted">{it.size && `Size ${it.size} · `}{inr(it.price)} × {it.qty}</p></div>
                <p className="tabular-nums">{inr(it.price * it.qty)}</p>
              </div>
            ))}
            <dl className="space-y-1.5 p-5 text-sm">
              <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd>{inr(o.subtotal)}</dd></div>
              {o.discount > 0 && <div className="flex justify-between text-leaf"><dt>Coupon {o.couponCode}</dt><dd>−{inr(o.discount)}</dd></div>}
              <div className="flex justify-between"><dt className="text-muted">Shipping</dt><dd>{o.shipping ? inr(o.shipping) : 'Free'}</dd></div>
              <div className="flex justify-between border-t border-line pt-2 font-display text-2xl"><dt>Total</dt><dd>{inr(o.total)}</dd></div>
            </dl>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="card p-5 text-sm leading-relaxed">
              <p className="eyebrow mb-2">Customer</p>
              <p className="font-medium">{o.name}</p>
              <p><a href={`mailto:${o.email}`} className="text-leaf hover:underline">{o.email}</a></p>
              <p><a href={`tel:${o.phone}`} className="text-leaf hover:underline">{o.phone}</a></p>
              <a href={`https://wa.me/${o.phone.replace(/\D/g, '').replace(/^(\d{10})$/, '91$1')}`} target="_blank" rel="noreferrer" className="mt-2 inline-block text-xs text-pink-deep hover:underline">Message on WhatsApp ↗</a>
            </div>
            <div className="card p-5 text-sm leading-relaxed">
              <p className="eyebrow mb-2">Ship to</p>
              <p>{o.address}</p>
              <p>{o.city}, {o.state} – {o.pincode}</p>
              {o.notes && <p className="mt-2 rounded-xs bg-cream-2 p-2 text-xs"><b>Note:</b> {o.notes}</p>}
            </div>
          </div>
        </div>
        <OrderStatusForm id={o.id} status={o.status} paymentStatus={o.paymentStatus} paymentMethod={o.paymentMethod} />
      </div>
    </div>
  );
}
