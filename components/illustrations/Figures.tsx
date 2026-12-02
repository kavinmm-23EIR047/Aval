'use client';
import { motion } from 'framer-motion';

export type Look = 'saree' | 'kurta' | 'lehenga' | 'anarkali';

const LOOK_META: Record<Look, { src: string; label: string }> = {
  saree: { src: '/images/catalog/cat-threefold-grace.jpeg', label: 'Threefold Grace ethnic set' },
  kurta: { src: '/images/catalog/cat-cool-set.jpeg', label: 'Cool Set cotton co-ord' },
  lehenga: { src: '/images/catalog/cat-fashion-flow-fits.jpeg', label: 'Fashion Flow Fits maxi dress' },
  anarkali: { src: '/images/catalog/cat-flowy-anarkali.jpeg', label: 'Flowy Anarkali silhouette' },
};

/** Animated editorial photo inside an arch frame (used on About & Admin login). */
export function Figure({ look, className = '' }: { look: Look; className?: string }) {
  const { src, label } = LOOK_META[look];
  return (
    <motion.div
      className={`relative h-full w-full overflow-hidden border border-line bg-sandal ${className}`}
      initial={{ opacity: 0, scale: 1.03 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.75, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={label} className="h-full w-full object-cover object-top select-none" />
      <div className="arch pointer-events-none absolute inset-2 border border-gold/40" aria-hidden />
    </motion.div>
  );
}
