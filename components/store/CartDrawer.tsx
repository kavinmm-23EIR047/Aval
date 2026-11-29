'use client';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import { useCart } from './CartProvider';
import { inr } from '@/lib/format';
import { EmptyMark } from '../illustrations/Icons';
import { Svg } from './Header';

export function QtyStepper({ value, onChange, max = 10 }: { value: number; onChange: (n: number) => void; max?: number }) {
  return (
    <div className="inline-flex h-10 items-center rounded-xs border border-line bg-paper">
      <button type="button" className="h-full w-9 hover:bg-sandal disabled:opacity-40" onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Decrease">−</button>
      <span className="w-6 text-center text-sm tabular-nums">{value}</span>
      <button type="button" className="h-full w-9 hover:bg-sandal disabled:opacity-40" onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Increase">+</button>
    </div>
  );
}

export function CartDrawer({ freeShippingMin }: { freeShippingMin: number }) {
  const { items, drawer, setDrawer, subtotal, setQty, remove } = useCart();
  const left = Math.max(0, freeShippingMin - subtotal);
  const pct = freeShippingMin ? Math.min(100, (subtotal / freeShippingMin) * 100) : 100;

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : '';
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setDrawer(false);
    window.addEventListener('keydown', k);
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [drawer, setDrawer]);

  return (
    <AnimatePresence>
      {drawer && (
        <>
          <motion.div className="fixed inset-0 z-[60] bg-ink/40 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} />
          <motion.aside role="dialog" aria-label="Shopping bag"
            className="fixed inset-y-0 right-0 z-[61] flex w-full max-w-md flex-col bg-cream shadow-2xl"
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 28, stiffness: 260 }}>
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <h2 className="text-2xl text-green">Your bag</h2>
              <button onClick={() => setDrawer(false)} aria-label="Close bag"><Svg d={<path d="M6 6l12 12M18 6 6 18" />} /></button>
            </div>

            {items.length > 0 && freeShippingMin > 0 && (
              <div className="px-6 pt-4">
                <p className="text-sm text-muted">{left > 0 ? <>You’re <b className="text-pink-deep">{inr(left)}</b> away from free shipping</> : <>You have <b className="text-leaf">free shipping</b> on this order</>}</p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
                  <motion.div className="h-full rounded-full bg-gold" initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ type: 'spring', damping: 20 }} />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <EmptyMark />
                  <p className="mt-5 font-display text-2xl">Your bag is empty</p>
                  <p className="mt-1 text-sm text-muted">Add a piece and it will show up here.</p>
                  <Link href="/shop" onClick={() => setDrawer(false)} className="btn mt-6">Start shopping</Link>
                </div>
              ) : (
                <ul className="space-y-4">
                  <AnimatePresence initial={false}>
                    {items.map((it) => (
                      <motion.li key={it.productId + it.size} layout initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 60, height: 0 }}
                        className="flex gap-4 rounded-none bg-paper p-3">
                        <Link href={`/product/${it.slug}`} onClick={() => setDrawer(false)} className="shrink-0">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={it.image} alt={it.name} className="h-28 w-22 rounded-xs object-cover" style={{ width: 88 }} />
                        </Link>
                        <div className="flex flex-1 flex-col">
                          <p className="font-display text-lg leading-tight">{it.name}</p>
                          {it.size && <p className="text-xs text-muted">Size: {it.size}</p>}
                          <p className="mt-1 text-sm font-medium">{inr(it.price)}</p>
                          <div className="mt-auto flex items-center justify-between">
                            <QtyStepper value={it.qty} max={Math.min(10, it.stock || 10)} onChange={(n) => setQty(it.productId, it.size, n)} />
                            <button onClick={() => remove(it.productId, it.size)} className="text-xs text-muted underline-offset-4 hover:text-pink-deep hover:underline">Remove</button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-line bg-paper px-6 py-5">
                <div className="mb-1 flex justify-between font-display text-2xl"><span>Subtotal</span><span>{inr(subtotal)}</span></div>
                <p className="mb-4 text-xs text-muted">Coupons & shipping are applied at checkout.</p>
                <div className="grid grid-cols-2 gap-3">
                  <Link href="/cart" onClick={() => setDrawer(false)} className="btn btn-ghost">View bag</Link>
                  <Link href="/checkout" onClick={() => setDrawer(false)} className="btn">Checkout</Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
