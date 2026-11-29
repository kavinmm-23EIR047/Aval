'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { LOOKS, MoodContext, type Look } from './Figures';

const ORDER: Look[] = ['saree', 'kurta', 'lehenga', 'anarkali'];
const loop = (duration: number, delay = 0) => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' as const });

type Layout = {
  w: number; h: number;
  /** top-left corner of each 400×520 figure */
  at: [number, number][];
  /** bubble anchor (x of the speaker's head, y of the bubble's bottom) */
  bubble: [number, number][];
};
const WIDE: Layout = {
  w: 1240, h: 640,
  at: [[-18, 132], [262, 108], [556, 134], [838, 110]],
  bubble: [[184, 176], [464, 152], [758, 178], [1040, 154]],
};
const TALL: Layout = {
  w: 640, h: 1030,
  at: [[-20, 70], [260, 70], [-20, 510], [260, 510]],
  bubble: [[182, 118], [462, 118], [182, 558], [462, 558]],
};

/** Boutique interior behind the group: one arched alcove for each woman. */
function Boutique({ layout }: { layout: Layout }) {
  const colours = ['#F6CDBF', '#CFDDBF', '#F5DA97', '#DEC5E6'];
  return (
    <g>
      {layout.at.map(([x, y], i) => {
        const cx = x + 202, top = y + 24;
        return (
          <motion.g key={i} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.12, duration: 0.8 }}>
            <path d={`M${cx - 142} ${y + 520} V${top + 142} a142 142 0 0 1 284 0 V${y + 520} Z`} fill={colours[i]} />
            <path d={`M${cx - 156} ${y + 520} V${top + 142} a156 156 0 0 1 312 0 V${y + 520}`} fill="none" stroke="#D9A43A" strokeWidth="2" />
            <g transform={`translate(${cx} ${top + 142})`}>
              <motion.circle r="122" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="2 14" strokeLinecap="round" animate={{ rotate: 360 }} transition={{ duration: 70, repeat: Infinity, ease: 'linear' }} />
            </g>
          </motion.g>
        );
      })}
    </g>
  );
}

function Plant({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <motion.g animate={{ rotate: [-2.5, 2.5, -2.5] }} transition={loop(6)}>
        <path d="M0 0 C -4 -50 -30 -80 -44 -108 M0 0 C 6 -60 18 -90 14 -132 M0 0 C 10 -36 34 -56 52 -76" stroke="#3F6B40" strokeWidth="5" fill="none" strokeLinecap="round" />
        {[[-20, -50, -50], [14, -62, 30], [-34, -86, -20], [34, -52, 60], [12, -98, -35]].map(([a, b, r]) => (
          <path key={`${a}${b}`} transform={`translate(${a} ${b}) rotate(${r})`} d="M0 0 C 8 -16 28 -18 38 -6 C 26 6 10 6 0 0Z" fill="#4F7A4A" />
        ))}
        {[[-46, -112, 18], [14, -138, 21], [54, -80, 15]].map(([a, b, r], i) => (
          <g key={i} transform={`translate(${a} ${b})`}>
            <motion.g animate={{ rotate: [0, 30, 0], scale: [1, 1.1, 1] }} transition={loop(5, i)}>
              <circle r={r * 1.1} fill="none" />
              {[0, 72, 144, 216, 288].map((d) => <ellipse key={d} cy={-r * 0.56} rx={r * 0.44} ry={r * 0.56} fill="#E0719E" transform={`rotate(${d})`} />)}
              <circle r={r * 0.22} fill="#F2D08A" />
            </motion.g>
          </g>
        ))}
      </motion.g>
      <path d="M-30 0 H30 L22 44 H-22 Z" fill="#B96A42" /><path d="M-34 -4 H34 V8 H-34Z" fill="#CE7B4C" />
    </g>
  );
}

function Scene({ layout, lines, speaker, onPick, className }: { layout: Layout; lines: string[]; speaker: number; onPick: (i: number) => void; className: string }) {
  // one friend laughs along while someone else is speaking
  const laugher = (speaker + 2) % ORDER.length;
  return (
    <div className={`relative w-full ${className}`}>
      <svg viewBox={`0 0 ${layout.w} ${layout.h}`} className="block h-auto w-full overflow-hidden" role="img"
        aria-label="Illustration of four women in a saree, kurta, lehenga and anarkali chatting happily in the boutique">
        <Boutique layout={layout} />
        {ORDER.map((look, i) => {
          const [x, y] = layout.at[i];
          const { C } = LOOKS[look];
          const talking = speaker === i;
          // everyone leans a little toward whoever is talking
          const lean = talking ? 0 : speaker > i ? 1.6 : -1.6;
          return (
            <motion.g key={look} initial={{ opacity: 0, y: 70 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 + i * 0.16, duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
              onMouseEnter={() => onPick(i)} onClick={() => onPick(i)} className="cursor-pointer">
              <motion.g style={{ originX: 0.5, originY: 1 }}
                animate={{ rotate: lean, scale: talking ? 1.035 : 1 }} transition={{ type: 'spring', stiffness: 55, damping: 12 }}>
                <motion.g animate={{ y: talking ? [0, -7, 0, -4, 0] : [0, -3, 0] }} transition={talking ? loop(1.9) : loop(5, i * 0.7)}>
                  <svg x={x} y={y} width="400" height="520" viewBox="0 0 400 520" className="overflow-visible">
                    <MoodContext.Provider value={{ talking, laughing: laugher === i }}>
                      <C />
                    </MoodContext.Provider>
                  </svg>
                </motion.g>
              </motion.g>
            </motion.g>
          );
        })}
        <Plant x={46} y={layout.h - 40} />
        <Plant x={layout.w - 50} y={layout.h - 40} s={0.9} />
        <rect x="0" y={layout.h - 6} width={layout.w} height="6" fill="#24382B" />
      </svg>

      {/* speech bubble */}
      <AnimatePresence mode="wait">
        {lines[speaker] && (
          <motion.div key={speaker} aria-live="polite"
            className="pointer-events-none absolute z-10 w-[44%] max-w-[17rem] md:w-[22%]"
            style={{ left: `${(layout.bubble[speaker][0] / layout.w) * 100}%`, bottom: `${(1 - layout.bubble[speaker][1] / layout.h) * 100}%`, x: '-50%' }}
            initial={{ opacity: 0, scale: 0.6, y: 14 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.85, y: -8 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}>
            <div className="relative border border-ink bg-paper px-3.5 py-2.5 text-center shadow-[4px_4px_0_0_var(--color-gold)]" style={{ borderRadius: 18 }}>
              <p className="font-display text-[0.9rem] leading-snug text-ink md:text-[1.05rem]">
                {lines[speaker].split(' ').map((word, k) => (
                  <motion.span key={k} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.12 + k * 0.11 }}>{word} </motion.span>
                ))}
              </p>
              <span className="absolute -bottom-[7px] left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-ink bg-paper" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Four friends talking about the boutique. They take turns; hover or tap one to hear her. */
export function ChatScene({ lines }: { lines: string[] }) {
  const [speaker, setSpeaker] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setSpeaker((s) => (s + 1) % ORDER.length), 3600);
    return () => clearTimeout(t);
  }, [speaker]);
  return (
    <>
      <Scene layout={WIDE} lines={lines} speaker={speaker} onPick={setSpeaker} className="hidden md:block" />
      <Scene layout={TALL} lines={lines} speaker={speaker} onPick={setSpeaker} className="mx-auto max-w-md md:hidden" />
    </>
  );
}
