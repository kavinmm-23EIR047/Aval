'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { useCart } from './CartProvider';
import { inr } from '@/lib/format';

export type CardProduct = {
  id: number; name: string; slug: string; price: number; comparePrice: number; stock: number;
  images: string[]; sizes: string[]; isNew: boolean; category?: { name: string } | null;
};

export function ProductCard({ p, index = 0 }: { p: CardProduct; index?: number }) {
  const { add, toggleWish, inWish } = useCart();
  const [pick, setPick] = useState(false);
  const wished = inWish(p.id);
  const off = p.comparePrice > p.price ? Math.round(((p.comparePrice - p.price) / p.comparePrice) * 100) : 0;
  const soldOut = p.stock <= 0;

  const quickAdd = (size: string) => {
    add({ productId: p.id, slug: p.slug, name: p.name, image: p.images[0] || '', price: p.price, size, stock: p.stock });
    setPick(false);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.07, ease: [0.2, 0.7, 0.2, 1] }}
      className="group relative" onMouseLeave={() => setPick(false)}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-sandal">
        <Link href={`/product/${p.slug}`} aria-label={p.name} className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.images[0]} alt={p.name} loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition duration-[1.1s] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.04]" />
          {p.images[1] && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.images[1]} alt="" loading="lazy" aria-hidden
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
          )}
        </Link>

        <div className="pointer-events-none absolute left-3 top-3 flex gap-1.5">
          {soldOut ? <span className="badge bg-ink text-vanilla">Sold out</span> : <>
            {p.isNew && <span className="badge border border-line bg-paper text-ink">New</span>}
            {off > 0 && <span className="badge bg-pink text-vanilla">−{off}%</span>}
          </>}
        </div>

        <motion.button whileTap={{ scale: 0.85 }} aria-label={wished ? 'Remove from wishlist' : 'Save to wishlist'} aria-pressed={wished}
          onClick={() => toggleWish({ productId: p.id, slug: p.slug, name: p.name, image: p.images[0] || '', price: p.price })}
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-paper/90 backdrop-blur transition hover:bg-paper">
          <motion.svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" animate={wished ? { scale: [1, 1.35, 1] } : { scale: 1 }}>
            <path d="M12 20s-7-4.4-8.5-9A4.6 4.6 0 0 1 12 6.5 4.6 4.6 0 0 1 20.5 11C19 15.6 12 20 12 20Z"
              fill={wished ? '#D36CA9' : 'none'} stroke={wished ? '#D36CA9' : '#261C22'} strokeWidth="1.4" />
          </motion.svg>
        </motion.button>

        {!soldOut && (
          <div className="absolute inset-x-0 bottom-0 translate-y-full transition duration-500 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:translate-y-0 group-focus-within:translate-y-0 max-lg:hidden">
            {pick && p.sizes.length > 1 ? (
              <div className="flex flex-wrap justify-center gap-1 bg-paper p-2">
                {p.sizes.map((s) => (
                  <button key={s} onClick={() => quickAdd(s)} className="h-9 min-w-10 rounded-xs border border-line px-2 text-xs font-medium transition hover:border-ink hover:bg-ink hover:text-vanilla">{s}</button>
                ))}
              </div>
            ) : (
              <button onClick={() => (p.sizes.length > 1 ? setPick(true) : quickAdd(p.sizes[0] || ''))}
                className="h-12 w-full bg-ink text-sm font-semibold text-vanilla transition hover:bg-gold hover:text-ink">
                {p.sizes.length > 1 ? 'Choose size' : 'Add to bag'}
              </button>
            )}
          </div>
        )}
      </div>

      <Link href={`/product/${p.slug}`} className="mt-3.5 block">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[15px] font-medium leading-snug transition group-hover:text-pink">{p.name}</h3>
          <p className="shrink-0 text-right text-[15px] font-semibold tabular-nums">
            {inr(p.price)}
            {off > 0 && <span className="block text-xs font-normal text-muted line-through">{inr(p.comparePrice)}</span>}
          </p>
        </div>
        {p.category && <p className="mt-0.5 text-[13px] text-muted">{p.category.name}</p>}
      </Link>
    </motion.article>
  );
}
