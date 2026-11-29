'use client';
import { motion } from 'framer-motion';

export type Look = 'saree' | 'kurta' | 'lehenga' | 'anarkali';

type EyeRect = { cx: number; cy: number; rx: number; ry: number; lidColor: string; lashY: number };

export const LOOKS: Record<Look, { src: string; bg: string; label: string; eyes: [EyeRect, EyeRect]; blinkDelay: number }> = {
  saree: {
    src: '/assets/illustrations/look-saree.jpg',
    bg: '#F7EAE2',
    label: 'Editorial illustration of a smiling woman in a berry-pink Kanchi silk saree',
    eyes: [
      { cx: 323, cy: 376, rx: 31, ry: 14.5, lidColor: '#C98A4E', lashY: 386 },
      { cx: 453, cy: 376, rx: 35, ry: 14.5, lidColor: '#A86631', lashY: 386 },
    ],
    blinkDelay: 0.6,
  },
  kurta: {
    src: '/assets/illustrations/look-kurta.jpg',
    bg: '#E8EFE3',
    label: 'Editorial illustration of a warmly smiling woman in a Kanchi emerald-green kurta',
    eyes: [
      { cx: 340, cy: 369, rx: 34, ry: 17, lidColor: '#C58148', lashY: 381 },
      { cx: 466, cy: 369, rx: 36, ry: 17, lidColor: '#A6622B', lashY: 381 },
    ],
    blinkDelay: 1.1,
  },
  lehenga: {
    src: '/assets/illustrations/look-lehenga.jpg',
    bg: '#F7EBD6',
    label: 'Editorial illustration of a smiling woman in a crimson bridal lehenga and cream veil',
    eyes: [
      { cx: 344, cy: 367, rx: 32, ry: 17, lidColor: '#DD9A57', lashY: 379 },
      { cx: 469, cy: 368, rx: 35, ry: 18, lidColor: '#BD753A', lashY: 380 },
    ],
    blinkDelay: 1.8,
  },
  anarkali: {
    src: '/assets/illustrations/look-anarkali.jpg',
    bg: '#EFE6F2',
    label: 'Editorial illustration of a smiling woman in a plum-violet anarkali and blush pink dupatta',
    eyes: [
      { cx: 326, cy: 389, rx: 36, ry: 22, lidColor: '#D69862', lashY: 404 },
      { cx: 457, cy: 388, rx: 42, ry: 22, lidColor: '#B67847', lashY: 403 },
    ],
    blinkDelay: 0.9,
  },
};

/** Exact-matched SVG blinking eyelids layered cleanly over the 896×1200 portrait without altering the design. */
export function PortraitBlinkLayer({ eyes, delay = 0 }: { eyes: [EyeRect, EyeRect]; delay?: number }) {
  return (
    <svg viewBox="0 0 896 1200" preserveAspectRatio="xMidYMin slice" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 1, 1, 0, 0] }}
        transition={{
          duration: 4.4,
          delay,
          times: [0, 0.91, 0.935, 0.965, 0.99, 1],
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        {eyes.map((e, i) => (
          <g key={i}>
            <ellipse cx={e.cx} cy={e.cy} rx={e.rx} ry={e.ry} fill={e.lidColor} />
            <path
              d={`M${e.cx - e.rx + 4} ${e.lashY - 4} Q${e.cx} ${e.lashY + 8} ${e.cx + e.rx - 4} ${e.lashY - 4}`}
              fill="none"
              stroke="#241413"
              strokeWidth="4.6"
              strokeLinecap="round"
            />
          </g>
        ))}
      </motion.g>
    </svg>
  );
}

/** One illustrated editorial portrait inside an arched frame with natural eye blinking (used on About, Account & Login). */
export function Figure({ look, className = '' }: { look: Look; className?: string }) {
  const { src, bg, label, eyes, blinkDelay } = LOOKS[look];
  return (
    <motion.div
      className={`relative h-full w-full overflow-hidden ${className}`}
      style={{ backgroundColor: bg }}
      initial={{ opacity: 0, scale: 1.03 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.75, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={label}
        className="h-full w-full object-cover object-top select-none"
      />
      <PortraitBlinkLayer eyes={eyes} delay={blinkDelay} />
    </motion.div>
  );
}
