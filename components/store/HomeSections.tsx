'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ProductCard, type CardProduct } from './ProductCard';

/** Featured / New / On sale — one grid, switchable. */
export function ProductTabs({ tabs }: { tabs: { key: string; label: string; items: CardProduct[] }[] }) {
  const usable = tabs.filter((t) => t.items.length);
  const [tab, setTab] = useState(usable[0]?.key);
  const current = usable.find((t) => t.key === tab) || usable[0];
  if (!current) return null;
  return (
    <>
      <div className="flex gap-6 border-b border-line" role="tablist">
        {usable.map((t) => (
          <button key={t.key} role="tab" aria-selected={t.key === current.key} onClick={() => setTab(t.key)}
            className={`relative -mb-px pb-3 text-[15px] font-medium transition ${t.key === current.key ? 'text-ink' : 'text-muted hover:text-ink'}`}>
            {t.label} <span className="text-xs text-muted">{t.items.length}</span>
            {t.key === current.key && <motion.span layoutId="ptab" className="absolute inset-x-0 bottom-0 h-0.5 bg-ink" />}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={current.key} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
          className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4 2xl:gap-x-8">
          {current.items.map((p, i) => <ProductCard key={p.id} p={p} index={i} />)}
        </motion.div>
      </AnimatePresence>
    </>
  );
}

export function CopyCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button onClick={() => { navigator.clipboard?.writeText(code).catch(() => {}); setCopied(true); setTimeout(() => setCopied(false), 1800); }}
      className="group flex h-14 items-center gap-5 border border-dashed border-gold-deep bg-paper px-5 transition hover:border-solid hover:border-ink" aria-label={`Copy code ${code}`}>
      <span className="font-display text-2xl tracking-[.12em]">{code}</span>
      <span className="relative w-14 text-left text-sm font-semibold text-gold-deep">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={String(copied)} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} className="block">
            {copied ? 'Copied' : 'Copy'}
          </motion.span>
        </AnimatePresence>
      </span>
    </button>
  );
}

const QUOTES = [
  { q: 'The Kanchi silk felt like my grandmother’s, but styled like something I would choose today. It arrived wrapped with so much care.', n: 'Priya R.', c: 'Coimbatore', item: 'Kanchi silk saree' },
  { q: 'Finally a boutique that gets everyday wear right. My block-print kurta has been through ten washes and still looks new.', n: 'Divya S.', c: 'Bengaluru', item: 'Cotton kurta' },
  { q: 'They helped me pick a lehenga over WhatsApp and the fit was perfect for my sister’s wedding. Aval is my go-to now.', n: 'Meera K.', c: 'Madurai', item: 'Bridal lehenga' },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % QUOTES.length), 7000); return () => clearInterval(t); }, [i]);
  const q = QUOTES[i];
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <p className="font-script text-[2rem] leading-none text-berry">In her words</p>
        <h2 className="t-h2 mt-1 text-green">What she says</h2>
        <div className="mt-8 flex items-center gap-3">
          <button onClick={() => setI((i - 1 + QUOTES.length) % QUOTES.length)} aria-label="Previous review" className="grid h-12 w-12 place-items-center rounded-full border border-line transition hover:border-ink hover:bg-ink hover:text-ivory">←</button>
          <button onClick={() => setI((i + 1) % QUOTES.length)} aria-label="Next review" className="grid h-12 w-12 place-items-center rounded-full border border-line transition hover:border-ink hover:bg-ink hover:text-ivory">→</button>
          <span className="ml-3 text-sm tabular-nums text-muted">{i + 1} / {QUOTES.length}</span>
        </div>
      </div>
      <div className="relative min-h-[16rem] lg:col-span-8">
        <AnimatePresence mode="wait">
          <motion.figure key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}>
            <blockquote className="font-display text-[clamp(1.6rem,2.6vw,2.5rem)] leading-[1.25] text-ink">“{q.q}”</blockquote>
            <figcaption className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
              <span className="font-semibold">{q.n}, {q.c}</span>
              <span className="text-muted">bought a {q.item.toLowerCase()}</span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
        <div className="absolute inset-x-0 bottom-0 h-px bg-line">
          <motion.div key={i} className="h-px bg-ink" initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 7, ease: 'linear' }} />
        </div>
      </div>
    </div>
  );
}
