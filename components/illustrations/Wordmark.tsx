'use client';
import { motion, type Variants } from 'framer-motion';

const word: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.13 } } };
const letter: Variants = {
  hidden: { y: '0.45em', opacity: 0 },
  show: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 130, damping: 15 } },
};
const flower: Variants = {
  hidden: { scale: 0, rotate: -140, opacity: 0 },
  show: { scale: 1, rotate: 0, opacity: 1, transition: { delay: 0.55, type: 'spring', stiffness: 80, damping: 11, staggerChildren: 0.1, delayChildren: 0.6 } },
};
const petal: Variants = {
  hidden: { scale: 0 },
  show: { scale: 1, transition: { type: 'spring', stiffness: 110, damping: 10 } },
};

/** Five-petal periwinkle emblem above ள from the Aval logo. */
function LogoFlower() {
  return (
    <motion.svg viewBox="-50 -50 100 100" width="1em" height="1em" className="overflow-visible" variants={flower} aria-hidden>
      <motion.g animate={{ rotate: [-7, 9, -7] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
        <circle r="48" fill="none" />
        {[0, 72, 144, 216, 288].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <motion.g variants={petal}>
              <circle r="46" fill="none" />
              <path d="M0 0 C -20 -8 -30 -40 -4 -44 C 20 -47 26 -24 12 -10 C 8 -5 4 -2 0 0Z" fill="#D36CA9" stroke="#A6427E" strokeWidth="2.8" strokeLinejoin="round" />
              <path d="M1 -7 Q 0 -22 -3 -34" fill="none" stroke="#F9F6ED" strokeOpacity=".45" strokeWidth="1.6" strokeLinecap="round" />
            </motion.g>
          </g>
        ))}
        <circle r="7" fill="#E6B95C" />
      </motion.g>
    </motion.svg>
  );
}

/**
 * “ava” + Tamil “ள” with the periwinkle bloom above the last letter.
 * Reveals when scrolled into view; `replay` re-triggers on re-entry.
 */
export function Wordmark({
  size = 40,
  replay = false,
  tone = 'dark',
  className = '',
}: {
  size?: number | string;
  replay?: boolean;
  tone?: 'dark' | 'light' | 'gold';
  className?: string;
}) {
  const color = tone === 'light' ? 'text-vanilla' : tone === 'gold' ? 'text-gold-deep' : 'text-gold';
  return (
    <motion.span
      className={`relative inline-flex select-none items-baseline leading-none ${className}`}
      style={{ fontSize: size }}
      role="img"
      aria-label="Aval"
      variants={word}
      initial="hidden"
      whileInView="show"
      viewport={{ once: !replay, amount: 0.5 }}
    >
      {'ava'.split('').map((ch, i) => (
        <motion.span key={i} variants={letter} className={`inline-block font-logo font-bold tracking-[-0.02em] ${color}`} aria-hidden>
          {ch}
        </motion.span>
      ))}
      <span className="relative ml-[0.02em] inline-block" aria-hidden>
        <motion.span variants={letter} className={`inline-block font-tamil text-[0.98em] font-bold ${color}`}>
          ள
        </motion.span>
        <span className="absolute right-[-0.12em] top-[-0.36em] block text-[0.54em] leading-none">
          <LogoFlower />
        </span>
      </span>
    </motion.span>
  );
}
