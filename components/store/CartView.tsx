'use client';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from './CartProvider';
import { QtyStepper } from './CartDrawer';
import { inr } from '@/lib/format';
import { EmptyMark } from '../illustrations/Icons';
import { PageHeader } from './PageHeader';

export function CartView({ shippingFee, freeMin }: { shippingFee: number; freeMin: number }) {
  const { items, subtotal, setQty, remove, ready } = useCart();
  const shipping = freeMin > 0 && subtotal >= freeMin ? 0 : shippingFee;

  if (!ready) return <div className="min-h-[50vh]" />;
  if (!items.length) {
    return (
      <div className="container-x flex flex-col items-center py-24 text-center">
        <EmptyMark />
        <h1 className="t-h2 mt-7 text-green">Your bag is empty</h1>
        <p className="mt-3 text-muted">Add a piece and it will show up here.</p>
        <Link href="/shop" className="btn mt-8">Explore the boutique</Link>
      </div>
    );
  }

  return (
    <>
    <PageHeader title="Your bag" crumbs={[{ href: '/cart', label: 'Bag' }]} />
    <div className="container-x py-10">
      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
        <ul className="divide-y divide-line">
          <AnimatePresence initial={false}>
            {items.map((it) => (
              <motion.li key={it.productId + it.size} layout exit={{ opacity: 0, x: -40 }} className="flex gap-5 py-6">
                <Link href={`/product/${it.slug}`} className="shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={it.image} alt={it.name} className="h-36 w-28 bg-sandal object-cover" />
                </Link>
                <div className="flex flex-1 flex-col">
                  <div className="flex justify-between gap-4">
                    <div>
                      <Link href={`/product/${it.slug}`} className="font-display text-2xl leading-tight hover:text-pink-deep">{it.name}</Link>
                      {it.size && <p className="text-sm text-muted">Size: {it.size}</p>}
                    </div>
                    <p className="font-medium">{inr(it.price * it.qty)}</p>
                  </div>
                  <div className="mt-auto flex items-center justify-between">
                    <QtyStepper value={it.qty} max={Math.min(10, it.stock || 10)} onChange={(n) => setQty(it.productId, it.size, n)} />
                    <button onClick={() => remove(it.productId, it.size)} className="text-sm text-muted hover:text-pink-deep">Remove</button>
                  </div>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        <aside className="card h-fit p-6 lg:sticky lg:top-28">
          <h2 className="text-2xl">Summary</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd>{inr(subtotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-muted">Shipping</dt><dd>{shipping ? inr(shipping) : 'Free'}</dd></div>
          </dl>
          <div className="mt-4 flex justify-between border-t border-line pt-4 font-display text-2xl"><span>Total</span><span>{inr(subtotal + shipping)}</span></div>
          <p className="mt-1 text-xs text-muted">Have a coupon? Apply it at checkout.</p>
          <Link href="/checkout" className="btn mt-6 w-full">Proceed to checkout</Link>
          <Link href="/shop" className="mt-3 block text-center text-sm text-muted hover:text-ink">Continue shopping</Link>
        </aside>
      </div>
    </div>
    </>
  );
}
