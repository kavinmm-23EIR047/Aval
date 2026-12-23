'use client';
import { motion } from 'framer-motion';
import { Butterfly, Periwinkle, SparkleStar } from './Botanicals';

const DRIFTING_PETALS = [
  { left: '12%', delay: 0, dur: 9, size: 13, color: '#E88EB9', drift: '36px' },
  { left: '84%', delay: -3.2, dur: 10.5, size: 11, color: '#F2B6D3', drift: '-34px' },
  { left: '22%', delay: -5.4, dur: 11.5, size: 10, color: '#E6B95C', drift: '28px' },
  { left: '76%', delay: -1.8, dur: 9.5, size: 12, color: '#D36CA9', drift: '-28px' },
];

/**
 * Animated Story / About sanctuary portrait ("Her — strength, grace, courage"):
 * blends seamlessly into the dark Kanchi green background with live blinking eyes,
 * breathing golden aura, twinkling sparkles, drifting petals and fluttering botanicals.
 */
export function GardenScene({ className = '' }: { className?: string }) {
  return (
    <div className={`relative mx-auto aspect-square w-full ${className}`}>
      {/* Soft breathing golden aura behind her silhouette */}
      <motion.div
        aria-hidden
        animate={{ scale: [0.96, 1.06, 0.96], opacity: [0.22, 0.42, 0.22] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(227,176,75,0.28)_0%,rgba(227,176,75,0.06)_52%,transparent_75%)]"
      />

      {/* Arch cameo container blending the #20382A artwork smoothly into #D36CA9 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
        className="relative h-full w-full overflow-hidden rounded-t-[999px] border border-gold/45 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)]"
      >
        {/* Whisper-thin inner gold arch trim */}
        <div className="pointer-events-none absolute inset-2 z-10 rounded-t-[999px] border border-gold/20" aria-hidden />

        {/* Subtle breathing motion on the full editorial illustration */}
        <motion.div
          animate={{ scale: [1, 1.012, 1] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          className="relative h-full w-full"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/illustrations/story-her-scene.jpg"
            alt="Editorial portrait of a poised South Indian woman in an ivory and gold saree surrounded by blooming pink periwinkle flowers"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center select-none"
          />

          {/* Pixel-exact SVG natural eye blinking overlay (1024 × 1024) */}
          <svg viewBox="0 0 1024 1024" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0, 1, 1, 0, 0] }}
              transition={{
                duration: 4.8,
                delay: 0.9,
                times: [0, 0.91, 0.935, 0.965, 0.99, 1],
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              {[
                { cx: 394, cy: 303, rx: 30, ry: 14, col: '#C78E53', ly: 311 },
                { cx: 515, cy: 301, rx: 36, ry: 15, col: '#C58D52', ly: 310 },
              ].map((e, i) => (
                <g key={i}>
                  <ellipse cx={e.cx} cy={e.cy} rx={e.rx} ry={e.ry} fill={e.col} />
                  <path
                    d={`M${e.cx - e.rx + 3} ${e.ly - 2} Q${e.cx} ${e.ly + 7} ${e.cx + e.rx - 3} ${e.ly - 2}`}
                    fill="none"
                    stroke="#221312"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                </g>
              ))}
            </motion.g>
          </svg>
        </motion.div>

        {/* Soft edge fade into the dark Kanchi green background */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 [box-shadow:inset_0_0_32px_10px_#D36CA9]"
        />

        {/* Gentle floating periwinkle petals in the sanctuary */}
        <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden" aria-hidden>
          {DRIFTING_PETALS.map((p, i) => (
            <svg
              key={i}
              className="petal"
              viewBox="0 0 20 28"
              width={p.size}
              height={p.size * 1.4}
              style={{
                left: p.left,
                animationDuration: `${p.dur}s`,
                animationDelay: `${p.delay}s`,
                ['--drift' as string]: p.drift,
              }}
            >
              <path d="M10 0 C 20 8 18 22 10 28 C 2 22 0 8 10 0Z" fill={p.color} opacity=".8" />
            </svg>
          ))}
        </div>
      </motion.div>

      {/* Twinkling gold sparkles in outer corners */}
      <motion.div
        aria-hidden
        animate={{ scale: [0.85, 1.25, 0.85], opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute left-[7%] top-[14%] z-20"
      >
        <SparkleStar size={16} color="#E6B95C" />
      </motion.div>
      <motion.div
        aria-hidden
        animate={{ scale: [1.15, 0.8, 1.15], opacity: [0.85, 0.45, 0.85] }}
        transition={{ duration: 3.6, delay: 0.7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute right-[8%] top-[19%] z-20"
      >
        <SparkleStar size={13} color="#E6B95C" />
      </motion.div>

      {/* Living fluttering botanical accents near outer edges (never blocking her face) */}
      <div className="pointer-events-none absolute -bottom-3 -left-2 z-20 animate-float">
        <Periwinkle size={54} petal="#EB98C0" eye="#D36CA9" delay={0.3} />
      </div>
      <Butterfly className="pointer-events-none absolute bottom-[26%] right-[4%] z-20" size={38} delay={0.5} />
    </div>
  );
}
