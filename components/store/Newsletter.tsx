'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function Newsletter({ dark = false }: { dark?: boolean }) {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<{ msg: string; ok: boolean } | null>(null);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setState({ msg: 'You are on the list.', ok: true });
    setEmail('');
  }

  return (
    <form onSubmit={submit} className="relative">
      <div className={`flex items-center rounded-xs border p-1 ${dark ? 'border-vanilla/30' : 'border-line bg-paper'}`}>
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" aria-label="Email address"
          className={`min-w-0 flex-1 bg-transparent px-4 text-sm outline-none ${dark ? 'text-vanilla placeholder:text-vanilla/50' : 'placeholder:text-muted/60'}`} />
        <button className="btn btn-sm">Join</button>
      </div>
      <AnimatePresence>
        {state && (
          <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className={`mt-2 text-sm ${state.ok ? (dark ? 'text-gold' : 'text-ink') : 'text-pink-deep'}`}>
            {state.msg}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
