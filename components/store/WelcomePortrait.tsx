'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Figure } from '../illustrations/Figures';
import { Periwinkle, SparkleStar } from '../illustrations/Botanicals';

const GREETINGS = [
  'Hi! Vanakkam',
  'So glad you’re here',
  'Welcome back to Aval',
];

/** Animated blinking & smiling boutique emblem used on the Sign-in welcome experience. */
export function AnimatedSmiley({ size = 26, className = '' }: { size?: number; className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 36 36"
      width={size}
      height={size}
      className={className}
      aria-hidden
      animate={{ rotate: [-5, 7, -4, 0], scale: [1, 1.07, 1] }}
      transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
    >
      <circle cx="18" cy="18" r="16" fill="#FBE5A2" stroke="#B37E22" strokeWidth="1.6" />
      {/* rosy cheeks */}
      <circle cx="10.5" cy="20" r="2.6" fill="#E46A8B" opacity="0.55" />
      <circle cx="25.5" cy="20" r="2.6" fill="#E46A8B" opacity="0.55" />
      {/* blinking happy eyes */}
      <motion.g
        animate={{ scaleY: [1, 1, 0.15, 1] }}
        transition={{ duration: 3.8, times: [0, 0.88, 0.94, 1], repeat: Infinity }}
        style={{ transformOrigin: '18px 14.5px' }}
      >
        <circle cx="13" cy="14.5" r="1.9" fill="#2A1F22" />
        <circle cx="23" cy="14.5" r="1.9" fill="#2A1F22" />
      </motion.g>
      {/* warm smile */}
      <motion.path
        d="M11.5 20.5 C13.5 25.5 22.5 25.5 24.5 20.5"
        fill="none"
        stroke="#9E194D"
        strokeWidth="2.1"
        strokeLinecap="round"
        style={{ transformOrigin: '18px 21px' }}
        animate={{ scaleY: [1, 1.18, 1], scaleX: [1, 1.06, 1] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.svg>
  );
}

/** Smiling kurta portrait framed in an arch with animated "Hi!" greeting bubble and sparkles. */
export function WelcomePortrait() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % GREETINGS.length), 3200);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      {/* Mobile friendly compact welcoming banner above the form */}
      <div className="mb-2 flex items-center gap-4 border border-line bg-paper p-3.5 shadow-[3px_3px_0_0_var(--color-gold)] md:hidden">
        <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-t-full border border-gold/60 bg-[#E8EFE3]">
          <Figure look="kurta" className="h-full w-full" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <AnimatedSmiley size={24} />
            <motion.span
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="font-script text-[1.75rem] leading-none text-berry"
            >
              Hi!
            </motion.span>
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={idx}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.28 }}
              className="mt-1 font-display text-lg leading-tight text-green"
            >
              {GREETINGS[idx]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* Desktop arched portrait with floating animated Hi! speech badge and twinkling botanicals */}
      <div className="relative hidden px-6 pt-8 md:block">
        <div className="relative mx-auto max-w-[420px]">
          {/* floating Hi! smiley greeting badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.75, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
            transition={{
              opacity: { duration: 0.5, delay: 0.25 },
              scale: { type: 'spring', stiffness: 220, damping: 16, delay: 0.25 },
              y: { duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
            }}
            className="absolute -right-2 top-3 z-20 flex items-center gap-2.5 rounded-2xl border border-ink/80 bg-paper px-4 py-2.5 shadow-[4px_4px_0_0_var(--color-gold)]"
          >
            <AnimatedSmiley size={28} />
            <div>
              <span className="block font-script text-[1.55rem] leading-none text-berry">Hi!</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="block whitespace-nowrap font-display text-sm font-medium text-green"
                >
                  {GREETINGS[idx]}
                </motion.span>
              </AnimatePresence>
            </div>
            <span className="absolute -bottom-[6px] left-7 h-3 w-3 rotate-45 border-b border-r border-ink/80 bg-paper" aria-hidden />
          </motion.div>

          {/* twinkling gold sparkles and periwinkle accent */}
          <motion.div
            className="pointer-events-none absolute -left-3 top-14 z-10"
            animate={{ scale: [0.85, 1.2, 0.85], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <SparkleStar size={18} />
          </motion.div>
          <motion.div
            className="pointer-events-none absolute -bottom-3 -right-3 z-20"
            animate={{ rotate: [-6, 8, -6] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Periwinkle size={58} still />
          </motion.div>

          {/* gold offset arch border + portrait */}
          <div className="arch pointer-events-none absolute inset-0 translate-x-3 -translate-y-3 border border-gold/80" />
          <div className="arch relative aspect-[10/13] overflow-hidden border border-line/70">
            <Figure look="kurta" className="h-full w-full" />
          </div>
        </div>
      </div>
    </>
  );
}
