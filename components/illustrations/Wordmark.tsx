'use client';
import { motion, type Variants } from 'framer-motion';

const wordSlow: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.13 } } };
const wordFast: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };

const letterSlow: Variants = {
  hidden: { y: '0.45em', opacity: 0 },
  show: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 130, damping: 15 } },
};
const letterFast: Variants = {
  hidden: { y: '0.4em', opacity: 0 },
  show: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 200, damping: 18 } },
};

const flowerSlow: Variants = {
  hidden: { scale: 0, rotate: -140, opacity: 0 },
  show: { scale: 1, rotate: 0, opacity: 1, transition: { delay: 0.55, type: 'spring', stiffness: 80, damping: 11, staggerChildren: 0.1, delayChildren: 0.6 } },
};
const flowerFast: Variants = {
  hidden: { scale: 0, rotate: -110, opacity: 0 },
  show: { scale: 1, rotate: 0, opacity: 1, transition: { delay: 0.22, type: 'spring', stiffness: 150, damping: 14, staggerChildren: 0.05, delayChildren: 0.28 } },
};

const petalSlow: Variants = {
  hidden: { scale: 0 },
  show: { scale: 1, transition: { type: 'spring', stiffness: 110, damping: 10 } },
};
const petalFast: Variants = {
  hidden: { scale: 0 },
  show: { scale: 1, transition: { type: 'spring', stiffness: 180, damping: 13 } },
};

/** The five-petal periwinkle from the Aval logo: petals unfold, then it turns gently. */
function LogoFlower({ fast = false }: { fast?: boolean }) {
  return (
    <motion.svg viewBox="-50 -50 100 100" width="1em" height="1em" className="overflow-visible" variants={fast ? flowerFast : flowerSlow} aria-hidden>
      <motion.g animate={{ rotate: [-7, 9, -7] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
        <circle r="48" fill="none" />
        {[0, 72, 144, 216, 288].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <motion.g variants={fast ? petalFast : petalSlow}>
              <circle r="46" fill="none" />
              <path d="M0 0 C -20 -8 -30 -40 -4 -44 C 20 -47 26 -24 12 -10 C 8 -5 4 -2 0 0Z" fill="#D36CA9" stroke="#D36CA9" strokeWidth="3" strokeLinejoin="round" />
              <path d="M1 -7 Q 0 -22 -3 -34" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="1.6" strokeLinecap="round" />
            </motion.g>
          </g>
        ))}
        <circle r="7" fill="#E6B95C" />
      </motion.g>
    </motion.svg>
  );
}

/**
 * “ava” + Tamil “ள” with the periwinkle above the last letter.
 * Set `immediate` inside overlays/headers so it plays cleanly on mount without waiting on IntersectionObserver.
 */
export function Wordmark({
  size = 40,
  replay = false,
  immediate = false,
  fast = false,
  className = '',
}: {
  size?: number | string;
  replay?: boolean;
  immediate?: boolean;
  fast?: boolean;
  className?: string;
}) {
  const animProps = immediate
    ? { initial: 'hidden' as const, animate: 'show' as const }
    : { initial: 'hidden' as const, whileInView: 'show' as const, viewport: { once: !replay, amount: 0.2 } };

  return (
    <motion.span
      className={`relative inline-flex select-none items-baseline leading-none ${className}`}
      style={{ fontSize: size }}
      role="img"
      aria-label="Aval"
      variants={fast ? wordFast : wordSlow}
      {...animProps}
    >
      {'ava'.split('').map((ch, i) => (
        <motion.span key={i} variants={fast ? letterFast : letterSlow} className="inline-block font-logo font-bold tracking-[-0.02em] text-gold" aria-hidden>
          {ch}
        </motion.span>
      ))}
      <span className="relative ml-[0.02em] inline-block" aria-hidden>
        <motion.span variants={fast ? letterFast : letterSlow} className="inline-block font-tamil text-[0.8em] font-bold text-gold">
          ள
        </motion.span>
        <span className="absolute right-[0.02em] top-[-0.42em] block text-[0.62em] leading-none">
          <LogoFlower fast={fast} />
        </span>
      </span>
    </motion.span>
  );
}
