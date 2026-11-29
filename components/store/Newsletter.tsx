'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function Newsletter({ dark = false }: { dark?: boolean }) {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<{ msg: string; ok: boolean } | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const r = await fetch('/api/newsletter', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) });
    const d = await r.json();
    setBusy(false);
    setState({ msg: d.message || d.error, ok: r.ok });
    if (r.ok) setEmail('');
  }

  return (
    <form onSubmit={submit} className="relative">
      <div className={`flex items-center rounded-xs border p-1 ${dark ? 'border-ivory/30' : 'border-line bg-paper'}`}>
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" aria-label="Email address"
          className={`min-w-0 flex-1 bg-transparent px-4 text-sm outline-none ${dark ? 'text-cream placeholder:text-cream/50' : 'placeholder:text-muted/60'}`} />
        <button disabled={busy} className="btn btn-gold btn-sm">{busy ? '…' : 'Join'}</button>
      </div>
      <AnimatePresence>
        {state && (
          <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className={`mt-2 text-sm ${state.ok ? (dark ? 'text-gold' : 'text-leaf') : 'text-pink-deep'}`}>
            {state.msg}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
