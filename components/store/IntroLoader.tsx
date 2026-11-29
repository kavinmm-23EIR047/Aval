'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Wordmark } from '../illustrations/Wordmark';

const KEY = 'aval_intro_seen';

/**
 * Opening screen, once per visit: the big footer logo on green. Letters rise, the
 * periwinkle blooms above “ள”, the tagline writes in, then the panel lifts away.
 */
export function IntroLoader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === '1'; sessionStorage.setItem(KEY, '1'); } catch { /* storage blocked */ }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (seen || reduced) { setShow(false); return; }
    document.documentElement.style.overflow = 'hidden';
    const t = setTimeout(() => setShow(false), 2600);
    return () => { clearTimeout(t); document.documentElement.style.overflow = ''; };
  }, []);

  useEffect(() => { if (!show) document.documentElement.style.overflow = ''; }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div key="intro" className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-green"
          exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }}
          onClick={() => setShow(false)} aria-label="Loading Aval" role="status">
          <div className="kolam-dots pointer-events-none absolute inset-0 opacity-25" />
          <motion.div exit={{ y: -60, opacity: 0 }} transition={{ duration: 0.6 }} className="relative pt-[8vh]">
            <Wordmark size="min(30vw, 15rem)" />
          </motion.div>
          <motion.p className="relative mt-6 font-script text-[clamp(1.8rem,4vw,2.8rem)] text-ivory/90"
            initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }} animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
            transition={{ delay: 1.1, duration: 1, ease: 'easeInOut' }}>
            the essence of her
          </motion.p>
          <div className="absolute bottom-10 h-px w-40 overflow-hidden bg-ivory/15">
            <motion.div className="h-full bg-gold" initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 2.4, ease: 'easeInOut' }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
