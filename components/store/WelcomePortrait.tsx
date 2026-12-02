'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const HIGHLIGHTS = [
  { label: 'Threefold Grace', sub: 'Cotton sets crafted in Tiruppur.' },
  { label: 'Flowy Anarkali', sub: 'Breathable silhouettes for every occasion.' },
  { label: 'Your Aval Account', sub: 'Track orders, saved styles, and faster checkout.' },
];

/** Animated arched photo panel for Account sign-in. */
export function WelcomePortrait() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % HIGHLIGHTS.length), 3400);
    return () => clearInterval(t);
  }, []);

  const current = HIGHLIGHTS[idx];

  return (
    <div className="relative px-2 pt-2 md:px-6 md:pt-8">
      <div className="relative mx-auto max-w-[400px]">
        <div className="arch pointer-events-none absolute inset-0 hidden translate-x-3 -translate-y-3 border border-gold/80 md:block" />
        <div className="arch relative aspect-[10/13] overflow-hidden border border-line bg-sandal">
          <motion.img
            src="/images/catalog/cat-threefold-grace.jpeg"
            alt="Aval Boutique collection"
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-full w-full object-cover object-top select-none"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink/85 via-ink/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 z-10 p-6 text-vanilla">
            <AnimatePresence mode="wait">
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
              >
                <p className="text-lg font-semibold">{current.label}</p>
                <p className="mt-1 text-xs text-vanilla/80">{current.sub}</p>
              </motion.div>
            </AnimatePresence>
            <div className="mt-3 flex items-center gap-1.5">
              {HIGHLIGHTS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Highlight ${i + 1}`}
                  onClick={() => setIdx(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${i === idx ? 'w-5 bg-gold' : 'w-1.5 bg-vanilla/40'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
