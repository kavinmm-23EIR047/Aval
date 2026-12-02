'use client';
import { motion } from 'framer-motion';

/** Confirmation mark: animated ring, checkmark, and minimalist Goldenrod/Periwinkle accents. */
export function OrderCelebration({ name }: { name: string }) {
  return (
    <div className="relative mb-6 flex flex-col items-center">
      <div className="pointer-events-none absolute left-1/2 top-12" aria-hidden>
        {Array.from({ length: 10 }).map((_, i) => {
          const a = (i / 10) * Math.PI * 2;
          return (
            <motion.span
              key={i}
              className="absolute -left-1 -top-1 block h-2 w-2 rounded-full"
              style={{ backgroundColor: i % 2 === 0 ? '#E6B95C' : '#D36CA9' }}
              initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
              animate={{
                x: Math.cos(a) * (72 + (i % 2) * 18),
                y: Math.sin(a) * (54 + (i % 2) * 12),
                opacity: [0, 1, 0.7],
                scale: [0, 1.2, 0.85],
              }}
              transition={{ delay: 0.85 + i * 0.03, duration: 1.0, ease: [0.2, 0.7, 0.2, 1] }}
            />
          );
        })}
      </div>
      <svg viewBox="0 0 96 96" className="h-24 w-24" aria-hidden>
        <motion.circle cx="48" cy="48" r="44" fill="none" stroke="#E6B95C" strokeWidth="1.5"
          initial={{ pathLength: 0, rotate: -90 }} animate={{ pathLength: 1, rotate: -90 }} transition={{ duration: 1.1, ease: [0.7, 0, 0.2, 1] }} />
        <motion.path d="M30 50 L43 62 L67 36" fill="none" stroke="#D36CA9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.8, duration: 0.6 }} />
      </svg>
      <motion.p className="mt-4 text-sm font-semibold text-gold-deep" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
        Thank you, {name}. Your order is confirmed.
      </motion.p>
    </div>
  );
}
