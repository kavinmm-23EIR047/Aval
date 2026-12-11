'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { useCart } from './CartProvider';
import { QtyStepper } from './CartDrawer';
import { inr } from '@/lib/format';
import type { ProductView } from '@/lib/store';
import { LineIcon } from '../illustrations/Icons';

export function ProductDetail({ p, freeShippingMin, whatsapp }: { p: ProductView; freeShippingMin: number; whatsapp?: string }) {
  const { add, toggleWish, inWish } = useCart();
  const [img, setImg] = useState(0);
  const [size, setSize] = useState(p.sizes.length === 1 ? p.sizes[0] : '');
  const [qty, setQty] = useState(1);
  const [shake, setShake] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [tab, setTab] = useState<'desc' | 'details' | 'ship'>('desc');
  const off = p.comparePrice > p.price ? Math.round(((p.comparePrice - p.price) / p.comparePrice) * 100) : 0;
  const wished = inWish(p.id);
  const soldOut = p.stock <= 0;

  const addToBag = () => {
    if (p.sizes.length > 0 && !size) { setShake((s) => s + 1); return; }
    add({ productId: p.id, slug: p.slug, name: p.name, image: p.images[0] || '', price: p.price, size, stock: p.stock }, qty);
  };

  return (
    <section className="container-x grid gap-10 pt-6 md:grid-cols-[1.1fr_1fr] md:gap-16">
      {/* gallery */}
      <div className="flex flex-col-reverse gap-4 md:flex-row">
        <div className="flex gap-3 md:flex-col">
          {p.images.map((src, i) => (
            <button key={src + i} onClick={() => setImg(i)} aria-label={`Image ${i + 1}`}
              className={`h-24 w-[4.5rem] shrink-0 overflow-hidden border transition ${img === i ? 'border-ink' : 'border-transparent opacity-60 hover:opacity-100'}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
        <div className="relative aspect-[3/4] flex-1 cursor-zoom-in overflow-hidden bg-sandal"
          onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 }); }}
          onMouseLeave={() => setZoom(null)}>
          <AnimatePresence mode="wait">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <motion.img key={img} src={p.images[img]} alt={p.name}
              initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: zoom ? 1.8 : 1 }} exit={{ opacity: 0 }}
              transition={{ opacity: { duration: 0.4 }, scale: { duration: 0.4 } }}
              style={{ transformOrigin: zoom ? `${zoom.x}% ${zoom.y}%` : 'center' }}
              className="absolute inset-0 h-full w-full object-cover" />
          </AnimatePresence>
          {p.isNew && <span className="badge absolute left-4 top-4 bg-paper text-green">New</span>}
        </div>
      </div>

      {/* info */}
      <div className="md:sticky md:top-28 md:self-start">
        {p.category && <p className="eyebrow">{p.category.name}</p>}
        <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="t-h2 mt-2 text-green">{p.name}</motion.h1>
        <div className="mt-4 flex items-baseline gap-3">
          <span className="text-2xl font-semibold tabular-nums">{inr(p.price)}</span>
          {off > 0 && <><span className="text-lg text-muted line-through">{inr(p.comparePrice)}</span><span className="badge bg-pink text-white">Save {off}%</span></>}
        </div>
        <p className="mt-1 text-xs text-muted">Inclusive of all taxes</p>

        {p.colors.length > 0 && (
          <div className="mt-6 flex items-center gap-3 text-sm">
            <span className="text-muted">Colour:</span>
            {p.colors.map((c) => <span key={c.name} className="flex items-center gap-2"><span className="h-5 w-5 rounded-full ring-2 ring-line" style={{ background: c.hex }} />{c.name}</span>)}
          </div>
        )}

        {p.sizes.length > 0 && (
          <motion.div className="mt-6" animate={shake ? { x: [0, -8, 8, -6, 6, 0] } : {}} key={shake}>
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm">Size {!size && shake > 0 && <span className="ml-2 text-pink-deep">— please pick a size</span>}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {p.sizes.map((s) => (
                <button key={s} onClick={() => setSize(s)} data-active={size === s}
                  className="chip min-w-12 justify-center !py-2.5" aria-pressed={size === s}>{s}</button>
              ))}
            </div>
          </motion.div>
        )}

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {!soldOut && <QtyStepper value={qty} onChange={setQty} max={Math.min(10, p.stock)} />}
          <button onClick={addToBag} disabled={soldOut} className="btn flex-1">{soldOut ? 'Sold out' : 'Add to bag'}</button>
          <motion.button whileTap={{ scale: 0.85 }} onClick={() => toggleWish({ productId: p.id, slug: p.slug, name: p.name, image: p.images[0] || '', price: p.price })}
            className="grid h-[3.25rem] w-[3.25rem] place-items-center rounded-xs border border-line transition hover:border-green" aria-label="Wishlist" aria-pressed={wished}>
            <svg viewBox="0 0 24 24" className="h-5 w-5"><path d="M12 20s-7-4.4-8.5-9A4.6 4.6 0 0 1 12 6.5 4.6 4.6 0 0 1 20.5 11C19 15.6 12 20 12 20Z" fill={wished ? '#D36CA9' : 'none'} stroke={wished ? '#D36CA9' : '#2A1F22'} strokeWidth="1.6" /></svg>
          </motion.button>
        </div>
        {!soldOut && p.stock <= 5 && <p className="mt-3 flex items-center gap-2 text-sm text-pink-deep"><span className="h-2 w-2 animate-pulse rounded-full bg-pink-deep" />Only {p.stock} left — she’s popular!</p>}
        {whatsapp && (
          <a href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(`Hi Aval! I'm interested in ${p.name}`)}`} target="_blank" rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm text-leaf underline-offset-4 hover:underline">
            <LineIcon kind="chat" className="h-5 w-5" /> Ask about fit or colour on WhatsApp
          </a>
        )}

        <div className="mt-8 grid grid-cols-2 border border-line text-sm">
          <div className="flex items-center gap-3 p-4"><span className="text-gold-deep"><LineIcon kind="truck" className="h-6 w-6" /></span><span>Free shipping over {inr(freeShippingMin)}</span></div>
          <div className="flex items-center gap-3 border-l border-line p-4"><span className="text-gold-deep"><LineIcon kind="exchange" className="h-6 w-6" /></span><span>7-day easy exchange</span></div>
        </div>

        <div className="mt-8">
          <div className="flex gap-6 border-b border-line text-sm" role="tablist">
            {([['desc', 'Description'], ['details', 'Details & care'], ['ship', 'Shipping']] as const).map(([k, l]) => (
              <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`relative pb-3 ${tab === k ? 'text-ink' : 'text-muted'}`}>
                {l}
                {tab === k && <motion.span layoutId="tab-u" className="absolute inset-x-0 -bottom-px h-0.5 bg-pink-deep" />}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="whitespace-pre-line pt-4 text-[15px] leading-relaxed text-muted">
              {tab === 'desc' && p.description}
              {tab === 'details' && (p.details || 'Details coming soon.')}
              {tab === 'ship' && `Dispatched within 2–3 working days. Delivery in 4–7 days across India.\nFree shipping on orders above ${inr(freeShippingMin)}. Cash on delivery available.\nEasy 7-day exchange on unworn pieces with tags intact.`}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
