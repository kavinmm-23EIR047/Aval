'use client';
import { motion, useReducedMotion } from 'framer-motion';

/** Instagram tile: blooms into place in a staggered pattern; on hover the art zooms and the icon rises. */
export function InstaTile({ src, i, href, handle }: { src: string; i: number; href: string; handle: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.a href={href} target="_blank" rel="noreferrer" aria-label={`View @${handle} on Instagram`}
      className="group relative block aspect-[3/4] overflow-hidden border border-line/70 bg-[#FAF4E6]"
      initial={reduce ? false : { opacity: 0, scale: 0.8, rotate: i % 2 ? 3 : -3, borderRadius: '50%' }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0, borderRadius: '0%' }} viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: ((i % 3) + Math.floor(i / 3)) * 0.1, duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" loading="lazy" className="h-full w-full object-cover object-center transition duration-[900ms] ease-out group-hover:scale-105" />
      <span className="absolute inset-0 bg-pink/0 transition duration-500 group-hover:bg-pink/40" aria-hidden />
      <span className="absolute inset-0 grid translate-y-4 place-items-center text-ivory opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100" aria-hidden>
        <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
      </span>
    </motion.a>
  );
}
