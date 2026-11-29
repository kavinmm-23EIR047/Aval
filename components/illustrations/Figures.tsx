'use client';
import { motion } from 'framer-motion';

export type Look = 'saree' | 'kurta' | 'lehenga' | 'anarkali';

export const LOOKS: Record<Look, { src: string; bg: string; label: string }> = {
  saree: {
    src: '/assets/illustrations/look-saree.jpg',
    bg: '#F7EAE2',
    label: 'Editorial illustration of a smiling woman in a berry-pink Kanchi silk saree',
  },
  kurta: {
    src: '/assets/illustrations/look-kurta.jpg',
    bg: '#E8EFE3',
    label: 'Editorial illustration of a warmly smiling woman in a Kanchi emerald-green kurta',
  },
  lehenga: {
    src: '/assets/illustrations/look-lehenga.jpg',
    bg: '#F7EBD6',
    label: 'Editorial illustration of a smiling woman in a crimson bridal lehenga and cream veil',
  },
  anarkali: {
    src: '/assets/illustrations/look-anarkali.jpg',
    bg: '#EFE6F2',
    label: 'Editorial illustration of a smiling woman in a plum-violet anarkali and blush pink dupatta',
  },
};

/** One illustrated editorial portrait inside an arched frame (used on About, Account & Login). */
export function Figure({ look, className = '' }: { look: Look; className?: string }) {
  const { src, bg, label } = LOOKS[look];
  return (
    <motion.div
      className={`relative h-full w-full overflow-hidden ${className}`}
      style={{ backgroundColor: bg }}
      initial={{ opacity: 0, scale: 1.04 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.75, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={label}
        className="h-full w-full object-cover object-top select-none"
      />
    </motion.div>
  );
}
