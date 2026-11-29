'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { SparkleStar } from './Botanicals';
import type { Look } from './Figures';

const ORDER: Look[] = ['saree', 'kurta', 'lehenga', 'anarkali'];

/* Horizontal head positions (%) matching the four seated women in hero-team-scene.jpg */
const SPEAKERS: { look: Look; label: string; x: number; hitLeft: string; hitWidth: string }[] = [
  { look: 'saree', label: 'Sarees', x: 17.5, hitLeft: '4%', hitWidth: '24%' },
  { look: 'kurta', label: 'Kurtas', x: 40.5, hitLeft: '28%', hitWidth: '22%' },
  { look: 'lehenga', label: 'Lehengas', x: 61.5, hitLeft: '50%', hitWidth: '22%' },
  { look: 'anarkali', label: 'Anarkalis', x: 83, hitLeft: '72%', hitWidth: '24%' },
];

/** Four friends seated together in one boutique lounge having a warm group conversation. */
export function ChatScene({ lines }: { lines: string[] }) {
  const [speaker, setSpeaker] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setSpeaker((s) => (s + 1) % ORDER.length), 4200);
    return () => clearTimeout(t);
  }, [speaker, paused]);

  const active = SPEAKERS[speaker];

  return (
    <div
      className="relative mx-auto w-full"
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

      {/* Unified boutique seated team illustration + layered live speech bubbles */}
      <div className="relative mx-auto w-full max-w-[1160px] pt-6 sm:pt-8 md:pt-14">
        <div className="relative overflow-hidden rounded-t-[2rem] border border-line/80 bg-[#FAF4E6] shadow-[0_18px_50px_-28px_rgba(36,56,43,0.22)] md:rounded-t-[3.5rem]">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
            className="relative aspect-[16/9] w-full"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/illustrations/hero-team-scene.jpg"
              alt="Four South Indian women in a saree, kurta, lehenga and anarkali seated together on a boutique sofa chatting happily"
              className="h-full w-full object-cover object-center select-none"
            />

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
                  : 'border-line bg-paper/85 text-muted hover:border-ink hover:text-ink'
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${isTalking ? 'bg-gold' : 'bg-gold/50'}`} />
              {sp.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
