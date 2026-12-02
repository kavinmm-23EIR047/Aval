'use client';
import { motion } from 'framer-motion';

/** Minimal animated architectural hairline divider in Goldenrod & Periwinkle. */
export function HairlineDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`} aria-hidden>
      <motion.span
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="h-1.5 w-1.5 rotate-45 bg-pink"
      />
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
        style={{ transformOrigin: 'left' }}
        className="h-px w-28 bg-gradient-to-r from-gold via-gold to-transparent"
      />
    </div>
  );
}
