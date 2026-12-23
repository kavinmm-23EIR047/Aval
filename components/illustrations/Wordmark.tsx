'use client';
import { motion, type Variants } from 'framer-motion';

/*
 * The real Aval logo artwork, in two stacked transparent layers cut from the brand file:
 *   aval-logo-letters.png  the goldenrod “avaள”
 *   aval-logo-flower.png   the periwinkle, on the same 650 × 287 canvas
 * Keeping them separate lets the flower bloom and turn on its own.
 */
const RATIO = 650 / 287;
const FLOWER_ORIGIN = '82.6% 28.2%'; // centre of the flower on the canvas

const wrap: Variants = { hidden: {}, show: {} };
const letters = (fast: boolean): Variants => ({
  hidden: { opacity: 0, y: '18%', clipPath: 'inset(0 0 100% 0)' },
  show: { opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)', transition: { duration: fast ? 0.45 : 0.8, ease: [0.2, 0.7, 0.2, 1] } },
});
const flower = (fast: boolean): Variants => ({
  hidden: { opacity: 0, scale: 0, rotate: -120 },
  show: { opacity: 1, scale: 1, rotate: 0, transition: { delay: fast ? 0.25 : 0.5, type: 'spring', stiffness: fast ? 150 : 85, damping: 12 } },
});

/**
 * `size` sets the logo height (number = px, or any CSS length). It reveals when scrolled into view;
 * `replay` reveals again each time it comes back, `immediate` plays on mount (headers, overlays).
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
  const height = typeof size === 'number' ? `${Math.round(size * 1.15)}px` : `calc(${size} * 1.15)`;
  const animProps = immediate
    ? { initial: 'hidden' as const, animate: 'show' as const }
    : { initial: 'hidden' as const, whileInView: 'show' as const, viewport: { once: !replay, amount: 0.2 } };

  return (
    <motion.span className={`relative inline-block select-none align-middle ${className}`} style={{ height, aspectRatio: String(RATIO) }}
      role="img" aria-label="Aval" variants={wrap} {...animProps}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <motion.img src="/assets/aval-logo-letters.png" alt="" aria-hidden draggable={false} variants={letters(fast)}
        loading="eager" fetchPriority="high" decoding="async"
        className="absolute inset-0 h-full w-full" />
      <motion.span className="absolute inset-0 block" variants={flower(fast)} style={{ transformOrigin: FLOWER_ORIGIN }}>
        <motion.span className="block h-full w-full" style={{ transformOrigin: FLOWER_ORIGIN }}
          animate={{ rotate: [-6, 8, -6] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/aval-logo-flower.png" alt="" aria-hidden draggable={false} loading="eager" fetchPriority="low" decoding="async" className="h-full w-full" />
        </motion.span>
      </motion.span>
    </motion.span>
  );
}
