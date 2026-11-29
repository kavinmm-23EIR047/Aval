'use client';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '@/components/store/CartProvider';
import { EmptyMark } from '@/components/illustrations/Icons';
import { PageHeader } from '@/components/store/PageHeader';
import { inr } from '@/lib/format';

export default function WishlistPage() {
  const { wishlist, toggleWish, ready } = useCart();
  if (!ready) return <div className="min-h-[50vh]" />;
  return (
    <>
    <PageHeader title="Wishlist" intro="Pieces you’ve saved. They stay here on this device." crumbs={[{ href: '/wishlist', label: 'Wishlist' }]} />
    <div className="container-x py-12">
      {wishlist.length === 0 ? (
        <div className="flex flex-col items-center py-16 text-center">
          <EmptyMark kind="heart" />
          <p className="mt-6 font-display text-2xl">Nothing saved yet</p>
          <p className="mt-2 text-muted">Tap the heart on any piece to keep it here.</p>
          <Link href="/shop" className="btn mt-6">Browse the boutique</Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence>
            {wishlist.map((w) => (
              <motion.div key={w.productId} layout exit={{ opacity: 0, scale: 0.9 }} className="group">
                <Link href={`/product/${w.slug}`} className="block aspect-[3/4] overflow-hidden bg-sandal">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={w.image} alt={w.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                </Link>
                <div className="mt-3 flex items-start justify-between gap-2 px-1">
                  <div><p className="text-[15px] font-medium leading-snug">{w.name}</p><p className="text-sm font-semibold">{inr(w.price)}</p></div>
                  <button onClick={() => toggleWish(w)} className="text-xs text-muted hover:text-pink-deep">Remove</button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
    </>
  );
}
