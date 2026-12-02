'use client';
import { motion } from 'framer-motion';

/**
 * Animated boutique showcase arch for About / Story sections,
 * breathing Goldenrod/Periwinkle aura, and gentle scale motion.
 */
export function GardenScene({ className = '' }: { className?: string }) {
  return (
    <div className={`relative mx-auto aspect-[3/4] w-full max-w-[420px] ${className}`}>
      <motion.div
        aria-hidden
        animate={{ scale: [0.95, 1.05, 0.95], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-[6%] rounded-full bg-[radial-gradient(circle,rgba(230,185,92,0.28)_0%,rgba(211,108,169,0.16)_52%,transparent_75%)]"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
        className="relative h-full w-full overflow-hidden rounded-t-[999px] border border-gold bg-vanilla/20 shadow-[0_24px_60px_-24px_rgba(58,44,39,0.28)]"
      >
        <div className="pointer-events-none absolute inset-2.5 z-10 rounded-t-[999px] border border-gold/60" aria-hidden />
        <motion.img
          src="/images/catalog/cat-kurti-dupatta-kart.jpeg"
          alt="Aval Boutique ethnic wear collection"
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="h-full w-full object-cover object-top select-none"
        />
      </motion.div>
    </div>
  );
}
