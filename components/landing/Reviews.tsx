'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import type { Review } from '@/lib/contact';

export type GoogleSummary = { rating: number; count: number; breakdown: number[]; allUrl: string; writeUrl: string };

const G = (
  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden>
    <path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.4-.2-2.1H12v4h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2-1.9 3.2-4.7 3.2-7.9Z" />
    <path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.2 1.1-3.7 1.1-2.8 0-5.2-1.9-6-4.5H2.3V17A11 11 0 0 0 12 23Z" />
    <path fill="#FBBC05" d="M6 14.2a6.6 6.6 0 0 1 0-4.3V7H2.3a11 11 0 0 0 0 9.9L6 14.2Z" />
    <path fill="#EA4335" d="M12 5.4c1.6 0 3 .6 4.1 1.6l3.1-3.1A11 11 0 0 0 2.3 7L6 9.9c.8-2.6 3.2-4.5 6-4.5Z" />
  </svg>
);

function Stars({ value }: { value: number }) {
  return (
    <span className="flex gap-0.5" role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => {
        const fill = Math.max(0, Math.min(1, value - i + 1));
        const id = `rv-star-${i}-${Math.round(fill * 100)}`;
        return (
          <svg key={i} viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
            <defs><linearGradient id={id}><stop offset={fill} stopColor="#E6B95C" /><stop offset={fill} stopColor="#EBDDC2" /></linearGradient></defs>
            <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" fill={`url(#${id})`} />
          </svg>
        );
      })}
    </span>
  );
}

const SLIDE = 7000;

export function Reviews({ reviews, google }: { reviews: Review[]; google: GoogleSummary | null }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = reviews.length;

  useEffect(() => {
    if (n < 2 || paused) return;
    const t = setTimeout(() => setI((x) => (x + 1) % n), SLIDE);
    return () => clearTimeout(t);
  }, [i, n, paused]);

  const r = n ? reviews[i % n] : null;

  return (
    <div className="grid gap-10 lg:grid-cols-12" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="lg:col-span-4">
        <span className="kicker text-berry">in her words</span>
        <h2 className="t-h2 mt-2 text-green">What she says about us</h2>

        {n > 1 && (
          <div className="mt-8 flex items-center gap-3">
            <button onClick={() => setI((i - 1 + n) % n)} aria-label="Previous review" className="grid h-12 w-12 place-items-center rounded-full border border-line transition hover:border-green hover:bg-green hover:text-ivory">←</button>
            <button onClick={() => setI((i + 1) % n)} aria-label="Next review" className="grid h-12 w-12 place-items-center rounded-full border border-line transition hover:border-green hover:bg-green hover:text-ivory">→</button>
            <span className="ml-3 text-sm tabular-nums text-muted">{(i % n) + 1} / {n}</span>
          </div>
        )}

        {google && (
          <div className="mt-10 border-t border-line pt-6">
            <p className="flex items-center gap-2 text-sm font-semibold text-ink">{G} Google rating</p>
            <div className="mt-2 flex items-center gap-3">
              <span className="text-[2.4rem] font-medium leading-none tracking-[-0.04em] text-ink">{google.rating.toFixed(1)}</span>
              <span>
                <Stars value={google.rating} />
                <span className="mt-0.5 block text-xs text-muted">{google.count} reviews on Google</span>
              </span>
            </div>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-[15px]">
              {google.writeUrl && <a href={google.writeUrl} target="_blank" rel="noreferrer" className="link-line text-green">Write a review</a>}
              {google.allUrl && <a href={google.allUrl} target="_blank" rel="noreferrer" className="link-line">See all reviews</a>}
            </div>
          </div>
        )}
      </div>

      {r && (
        <div className="relative min-h-[9rem] border-l-2 border-gold pb-6 pl-5 md:min-h-[14rem] md:pl-10 lg:col-span-8 lg:self-center">
          <AnimatePresence mode="wait">
            <motion.figure key={i} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }} aria-live="polite">
              <blockquote className="text-[clamp(1.45rem,2.5vw,2.3rem)] font-medium leading-[1.3] tracking-[-0.02em] text-ink">“{r.text}”</blockquote>
              <figcaption className="mt-7 flex items-center gap-2 text-sm">
                <span className="font-semibold capitalize text-green">{r.name}</span>
                {r.place && <span className="text-muted">· {r.place}</span>}
                <span className="ml-1">{G}</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
          {n > 1 && (
            <div className="absolute bottom-0 left-5 right-0 h-px bg-line md:left-10">
              <motion.div key={`${i}-${paused}`} className="h-px bg-pink" initial={{ width: 0 }} animate={{ width: paused ? undefined : '100%' }} transition={{ duration: SLIDE / 1000, ease: 'linear' }} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
