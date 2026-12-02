'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Wordmark } from '../illustrations/Wordmark';

const KEY = 'aval_intro_seen';

/**
 * Opening screen, once per visit: calm Vanilla (#F9F6ED) canvas with a
 * Goldenrod (#E6B95C) accent band, avaள wordmark, and Periwinkle bloom.
 */
export function IntroLoader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === '1'; sessionStorage.setItem(KEY, '1'); } catch { /* storage blocked */ }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (seen || reduced) { setShow(false); return; }
    document.documentElement.style.overflow = 'hidden';
    const t = setTimeout(() => setShow(false), 2200);
    return () => { clearTimeout(t); document.documentElement.style.overflow = ''; };
  }, []);

  useEffect(() => { if (!show) document.documentElement.style.overflow = ''; }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div key="intro" className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-vanilla"
          exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.85, ease: [0.7, 0, 0.2, 1] }}
          onClick={() => setShow(false)} aria-label="Loading Aval" role="status">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gold md:w-6" aria-hidden />
          <motion.div exit={{ y: -50, opacity: 0 }} transition={{ duration: 0.5 }} className="relative pt-[4vh]">
            <Wordmark size="min(26vw, 12rem)" tone="gold" />
          </motion.div>
          <motion.p className="relative mt-5 text-xs font-semibold uppercase tracking-[0.26em] text-muted"
            initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }} animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
            transition={{ delay: 0.75, duration: 0.8, ease: 'easeInOut' }}>
            the essence of her
          </motion.p>
          <div className="absolute bottom-10 h-px w-40 overflow-hidden bg-line">
            <motion.div className="h-full bg-gold" initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 2.0, ease: 'easeInOut' }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
