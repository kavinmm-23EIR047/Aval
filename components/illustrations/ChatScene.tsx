'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { SparkleStar } from './Botanicals';
import type { Look } from './Figures';

const ORDER: Look[] = ['saree', 'kurta', 'lehenga', 'anarkali'];

type SpeakerSpec = {
  look: Look;
  label: string;
  x: number;
  hitLeft: string;
  hitWidth: string;
  handSrc: string;
  handPivot: string;
  gestureAngles: number[];
  eyes: { cx: number; cy: number; rx: number; ry: number; lidColor: string; lashY: number }[];
  mouth: { cx: number; cy: number; rx: number; ry: number };
  cheekGlow: { cx: number; cy: number };
  blinkDelay: number;
};

/* Precision coordinates mapped to the 1376 × 768 hero-team-base.jpg scene — preserves 100% of the design */
const SPEAKERS: SpeakerSpec[] = [
  {
    look: 'saree',
    label: 'Sarees',
    x: 17.5,
    hitLeft: '4%',
    hitWidth: '24%',
    handSrc: '/assets/illustrations/hero-hand-0.png',
    handPivot: '20.3% 73.4%',
    gestureAngles: [0, -2.6, -0.5, -2.2, 0],
    eyes: [
      { cx: 289, cy: 263.5, rx: 13, ry: 5.5, lidColor: '#CA8A5A', lashY: 267 },
      { cx: 316, cy: 263, rx: 4, ry: 5, lidColor: '#CA8A5A', lashY: 266 },
    ],
    mouth: { cx: 300.5, cy: 303, rx: 9.5, ry: 3 },
    cheekGlow: { cx: 274, cy: 282 },
    blinkDelay: 0.4,
  },
  {
    look: 'kurta',
    label: 'Kurtis',
    x: 40.5,
    hitLeft: '28%',
    hitWidth: '22%',
    handSrc: '/assets/illustrations/hero-hand-1.png',
    handPivot: '34.0% 70.6%',
    gestureAngles: [0, -2.5, -0.4, -2.0, 0],
    eyes: [
      { cx: 576, cy: 264, rx: 12, ry: 6, lidColor: '#C98A57', lashY: 268 },
      { cx: 605.5, cy: 263.5, rx: 5.5, ry: 5.5, lidColor: '#C98A57', lashY: 267 },
    ],
    mouth: { cx: 592, cy: 304, rx: 11, ry: 3 },
    cheekGlow: { cx: 562, cy: 283 },
    blinkDelay: 1.9,
  },
  {
    look: 'lehenga',
    label: 'Salwar Sets',
    x: 61.5,
    hitLeft: '50%',
    hitWidth: '22%',
    handSrc: '/assets/illustrations/hero-hand-2.png',
    handPivot: '58.3% 71.9%',
    gestureAngles: [0, -2.6, -0.5, -2.2, 0],
    eyes: [
      { cx: 815, cy: 264, rx: 12, ry: 6, lidColor: '#BD8457', lashY: 268 },
      { cx: 855.5, cy: 264.5, rx: 13.5, ry: 6.5, lidColor: '#B98052', lashY: 269 },
    ],
    mouth: { cx: 838, cy: 300.5, rx: 12, ry: 3.4 },
    cheekGlow: { cx: 862, cy: 281 },
    blinkDelay: 3.1,
  },
  {
    look: 'anarkali',
    label: 'Co-ords',
    x: 83,
    hitLeft: '72%',
    hitWidth: '24%',
    handSrc: '/assets/illustrations/hero-hand-3.png',
    handPivot: '82.4% 73.6%',
    gestureAngles: [0, 3.0, 0.6, 2.5, 0],
    eyes: [
      { cx: 1093, cy: 263, rx: 4.5, ry: 5, lidColor: '#B87849', lashY: 266 },
      { cx: 1126.5, cy: 264.5, rx: 12.5, ry: 6.5, lidColor: '#CE8753', lashY: 269 },
    ],
    mouth: { cx: 1114, cy: 302.5, rx: 8.5, ry: 3 },
    cheekGlow: { cx: 1138, cy: 282 },
    blinkDelay: 4.2,
  },
];

/** Four friends seated together in one boutique lounge with natural eye blinks, talking smiles, and hand gestures. */
export function ChatScene({ lines, showControls = true, fullScreen = false }: { lines: string[]; showControls?: boolean; fullScreen?: boolean }) {
  const [speaker, setSpeaker] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setSpeaker((s) => (s + 1) % ORDER.length), 4200);
    return () => clearTimeout(t);
  }, [speaker, paused]);

  const active = SPEAKERS[speaker];
  const smiler = (speaker + 2) % SPEAKERS.length;

  return (
    <div
      className={`relative mx-auto w-full ${fullScreen ? 'max-w-[1440px]' : ''}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Mobile clean conversation card docked above the seated group with gliding pointer */}
      <div className="relative mb-3 md:hidden">
        <AnimatePresence mode="wait">
          {lines[speaker] && (
            <motion.div
              key={speaker}
              aria-live="polite"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.28 }}
              className="relative w-full border border-ink/80 bg-paper px-4 py-3 text-center shadow-[3px_3px_0_0_var(--color-gold)]"
              style={{ borderRadius: 16 }}
            >
              <p className="mb-0.5 flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-berry">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                {active.label}
              </p>
              <p className="font-display text-[1.02rem] leading-snug text-ink">{lines[speaker]}</p>
            </motion.div>
          )}
        </AnimatePresence>
        <motion.span
          aria-hidden
          animate={{ left: `${active.x}%` }}
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
          className="absolute -bottom-[6px] h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-ink/80 bg-paper"
        />
      </div>

      {/* Unified boutique seated team illustration + animated hand sprites, blinking eyes & talking lips */}
      <div className={`relative mx-auto w-full ${fullScreen ? 'max-w-none pt-0' : 'max-w-[1160px] pt-6 sm:pt-8 md:pt-14'}`}>
        <div className={`relative overflow-hidden border border-line/80 bg-[#FAF4E6] shadow-[0_18px_50px_-28px_rgba(211,108,169,0.22)] ${fullScreen ? 'rounded-[1.75rem] md:rounded-[2.5rem]' : 'rounded-t-[2rem] md:rounded-t-[3.5rem]'}`}>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
            className="relative aspect-[1376/768] w-full"
          >
            {/* Base seated illustration with patched hand resting zones */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/illustrations/hero-team-base.jpg"
              alt="Four South Indian women seated together on a boutique sofa chatting happily"
              className="h-full w-full object-cover object-center select-none"
            />

            {/* Individual painted hand gesture layers — active speaker gently gestures with her hand */}
            {SPEAKERS.map((sp, i) => {
              const talking = speaker === i;
              return (
                <motion.img
                  key={sp.look}
                  src={sp.handSrc}
                  alt=""
                  aria-hidden
                  style={{ transformOrigin: sp.handPivot }}
                  animate={{ rotate: talking ? sp.gestureAngles : 0 }}
                  transition={
                    talking
                      ? { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
                      : { duration: 0.45, ease: 'easeOut' }
                  }
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center select-none"
                />
              );
            })}

            {/* Precision SVG facial animation overlay: staggered blinking eyes + talking smile articulation */}
            <svg viewBox="0 0 1376 768" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
              {SPEAKERS.map((sp, i) => {
                const talking = speaker === i;
                const smilingWarmly = smiler === i;
                return (
                  <g key={sp.look}>
                    {/* Staggered natural eye blinking */}
                    <motion.g
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0, 0, 1, 1, 0, 0] }}
                      transition={{
                        duration: 4.6,
                        delay: sp.blinkDelay,
                        times: [0, 0.91, 0.935, 0.965, 0.99, 1],
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    >
                      {sp.eyes.map((e, k) => (
                        <g key={k}>
                          <ellipse cx={e.cx} cy={e.cy} rx={e.rx} ry={e.ry} fill={e.lidColor} />
                          <path
                            d={`M${e.cx - e.rx + 1} ${e.lashY - 2} Q${e.cx} ${e.lashY + 3} ${e.cx + e.rx - 1} ${e.lashY - 2}`}
                            fill="none"
                            stroke="#221312"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        </g>
                      ))}
                    </motion.g>

                    {/* Talking smile articulation inside existing lip bounds */}
                    {talking && (
                      <motion.ellipse
                        cx={sp.mouth.cx}
                        cy={sp.mouth.cy}
                        rx={sp.mouth.rx}
                        ry={sp.mouth.ry}
                        fill="#5E161B"
                        style={{ transformOrigin: `${sp.mouth.cx}px ${sp.mouth.cy}px` }}
                        animate={{ scaleY: [0.15, 0.95, 0.3, 1.05, 0.25, 0.85, 0.15] }}
                        transition={{ duration: 1.35, repeat: Infinity, ease: 'easeInOut' }}
                      />
                    )}

                    {/* Warm rosy smile glow on attentive listening friend */}
                    <motion.circle
                      cx={sp.cheekGlow.cx}
                      cy={sp.cheekGlow.cy}
                      r="14"
                      fill="#E56858"
                      animate={{ opacity: smilingWarmly || talking ? [0.04, 0.14, 0.04] : 0 }}
                      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Soft warm spotlight aura highlighting whoever is currently speaking */}
            <motion.div
              aria-hidden
              animate={{ left: `${active.x}%` }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
              className="pointer-events-none absolute top-[18%] h-[64%] w-[26%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(217,164,58,0.18)_0%,transparent_70%)] mix-blend-multiply"
            />

            {/* Interactive click/hover targets over each seated woman */}
            {SPEAKERS.map((sp, i) => (
              <button
                key={sp.look}
                type="button"
                aria-label={`Hear from ${sp.label}`}
                onMouseEnter={() => setSpeaker(i)}
                onClick={() => setSpeaker(i)}
                style={{ left: sp.hitLeft, width: sp.hitWidth }}
                className="absolute inset-y-[18%] z-[5] cursor-pointer bg-transparent focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-berry"
              />
            ))}
          </motion.div>

          {/* Clean grounded boutique baseline */}
          <div className="h-[3px] w-full bg-green/85" />
        </div>

        {/* Desktop & tablet airy speech bubble floating cleanly above the active seated speaker */}
        <AnimatePresence mode="wait">
          {lines[speaker] && (
            <motion.div
              key={speaker}
              aria-live="polite"
              className="pointer-events-none absolute z-10 hidden w-[26%] min-w-[13rem] max-w-[20.5rem] md:block"
              style={{
                left: `${active.x}%`,
                bottom: '76%',
                x: '-50%',
              }}
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -6 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            >
              <div
                className="relative border border-ink/85 bg-paper px-4 py-2.5 text-center shadow-[4px_4px_0_0_var(--color-gold)]"
                style={{ borderRadius: 18 }}
              >
                <SparkleStar size={11} className="absolute -right-1.5 -top-1.5" />
                <p className="mb-0.5 flex items-center justify-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-berry">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                  {active.label}
                </p>
                <p className="font-display text-[0.98rem] leading-snug text-ink lg:text-[1.08rem]">
                  {lines[speaker].split(' ').map((word, k) => (
                    <motion.span
                      key={k}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.05 + k * 0.055 }}
                    >
                      {word}{' '}
                    </motion.span>
                  ))}
                </p>
                <span className="absolute -bottom-[7px] left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-ink/85 bg-paper" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Interactive team conversation tabs */}
      {showControls && (
        <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2" role="tablist" aria-label="Choose who is speaking">
          {SPEAKERS.map((sp, i) => {
            const isTalking = speaker === i;
            return (
              <button
                key={sp.look}
                type="button"
                role="tab"
                aria-selected={isTalking}
                onClick={() => setSpeaker(i)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-medium transition ${
                  isTalking
                    ? 'border-green bg-green text-ivory shadow-xs'
                    : 'border-line bg-paper/85 text-muted hover:border-green hover:text-ink'
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${isTalking ? 'bg-gold' : 'bg-gold/50'}`} />
                {sp.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
