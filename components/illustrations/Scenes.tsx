'use client';
import { useId } from 'react';
import { motion } from 'framer-motion';
import { BotanicalSprig, Butterfly, Periwinkle, SparkleStar } from './Botanicals';

/**
 * Clean botanical cameo for the Story / About sections on dark Kanchi green:
 * a serene deep-jade temple arch with a whisper-thin antique gold border and soft halo light
 * so the pink periwinkle flowers and leaves stand out clearly without busy lines behind them.
 */
export function GardenScene({ className = '' }: { className?: string }) {
  const sid = useId().replace(/:/g, '');
  return (
    <div className={`relative aspect-square w-full ${className}`}>
      {/* Serene velvet temple-arch backdrop + soft golden-hour radial light */}
      <svg viewBox="0 0 400 400" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id={`halo-${sid}`} cx="50%" cy="44%" r="46%">
            <stop offset="0" stopColor="#F7F2E8" stopOpacity="0.14" />
            <stop offset="0.55" stopColor="#D9A43A" stopOpacity="0.06" />
            <stop offset="1" stopColor="#1B2C21" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`niche-${sid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1B2C21" stopOpacity="0.92" />
            <stop offset="1" stopColor="#17261C" stopOpacity="0.98" />
          </linearGradient>
        </defs>

        {/* calm deep botanical arch cameo */}
        <path
          d="M54 374 V188 C54 92 120 26 200 26 C280 26 346 92 346 188 V374 Z"
          fill={`url(#niche-${sid})`}
        />
        {/* gentle ambient glow behind upper flowers */}
        <circle cx="200" cy="176" r="140" fill={`url(#halo-${sid})`} />

        {/* whisper-thin double gold architectural frame — clean, never crosses the petals */}
        <motion.path
          d="M54 374 V188 C54 92 120 26 200 26 C280 26 346 92 346 188 V374"
          fill="none" stroke="#D9A43A" strokeOpacity=".52" strokeWidth="1.4"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
        />
        <path
          d="M66 374 V192 C66 104 126 38 200 38 C274 38 334 104 334 192 V374"
          fill="none" stroke="#D9A43A" strokeOpacity=".22" strokeWidth="1"
        />
        {/* clean grounding shelf line at the bottom of the arch */}
        <path d="M40 374 H360" stroke="#D9A43A" strokeOpacity=".45" strokeWidth="1.2" strokeLinecap="round" />
      </svg>

      {/* delicate stars in open space along the outer arch corner */}
      <SparkleStar size={14} color="#E3B04B" className="pointer-events-none absolute left-[12%] top-[10%] opacity-75" />
      <SparkleStar size={11} color="#E3B04B" className="pointer-events-none absolute right-[13%] top-[24%] opacity-70" />

      {/* lush periwinkle botanicals with high-contrast dark-bg foliage */}
      <BotanicalSprig darkBg className="absolute bottom-[6.5%] left-[21%] w-[60%]" delay={0.2} />
      <BotanicalSprig darkBg flip className="absolute bottom-[6.5%] left-[12%] w-[42%]" petal="#D46BAE" delay={0.55} />

      <div className="absolute left-[11%] top-[16%] animate-float">
        <Periwinkle size={96} petal="#EB98C0" eye="#9E194D" delay={0.4} />
      </div>
      <div className="absolute bottom-[20%] right-[9%] animate-float [animation-delay:-3s]">
        <Periwinkle size={64} petal="#F4BED8" eye="#9E194D" delay={0.85} />
      </div>

      <Butterfly className="absolute right-[19%] top-[13%]" size={44} />
      <Butterfly className="absolute left-[14%] top-[56%]" size={32} color="#E58FB8" delay={1.4} />
    </div>
  );
}
