'use client';
import { motion } from 'framer-motion';
import { Periwinkle } from '../illustrations/Botanicals';

/** Confirmation mark: a ring and tick draw themselves in once after checkout. */
export function OrderCelebration({ name }: { name: string }) {
  return (
    <div className="relative mb-6 flex flex-col items-center">
      <div className="pointer-events-none absolute left-1/2 top-12" aria-hidden>
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return (
            <motion.div key={i} className="absolute -left-3 -top-3" initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
              animate={{ x: Math.cos(a) * (90 + (i % 3) * 22), y: Math.sin(a) * (60 + (i % 3) * 8), opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 + i * 0.03, duration: 1.1, ease: [0.2, 0.7, 0.2, 1] }}>
              <Periwinkle size={24} still petal={i % 3 === 0 ? '#E6B95C' : i % 2 ? '#E58FB8' : '#D36CA9'} />
            </motion.div>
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
        Nandri, {name}. Your order is confirmed.
      </motion.p>
    </div>
  );
}
