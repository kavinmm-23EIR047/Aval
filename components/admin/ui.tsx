'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { useRef, useState } from 'react';

export async function api<T = Record<string, unknown>>(method: string, url: string, body?: unknown): Promise<{ ok: boolean; data: T & { error?: string } }> {
  const r = await fetch(url, { method, headers: body ? { 'Content-Type': 'application/json' } : undefined, body: body ? JSON.stringify(body) : undefined });
  const data = await r.json().catch(() => ({}));
  return { ok: r.ok, data };
}

export function Field({ label, hint, children, className = '' }: { label: string; hint?: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="label">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-muted/80">{hint}</span>}
    </label>
  );
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label?: string }) {
  return (
    <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className="inline-flex items-center gap-2.5 text-sm">
      <span className={`relative h-6 w-11 rounded-full transition ${checked ? 'bg-leaf' : 'bg-line'}`}>
        <motion.span layout transition={{ type: 'spring', stiffness: 500, damping: 30 }} className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow ${checked ? 'right-1' : 'left-1'}`} />
      </span>
      {label}
    </button>
  );
}

export function Modal({ open, onClose, title, children, wide = false }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-ink/40 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
          <motion.div role="dialog" aria-modal aria-label={title} className={`card w-full ${wide ? 'max-w-3xl' : 'max-w-lg'} p-6 shadow-2xl md:p-8`}
            initial={{ y: 30, scale: 0.97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 20, opacity: 0 }}>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-3xl text-leaf">{title}</h2>
              <button onClick={onClose} aria-label="Close" className="text-2xl leading-none text-muted hover:text-ink">×</button>
            </div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Notice({ msg, ok = true }: { msg: string; ok?: boolean }) {
  return (
    <AnimatePresence>
      {msg && (
        <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role={ok ? 'status' : 'alert'}
          className={`rounded-xs px-4 py-3 text-sm ${ok ? 'bg-leaf/10 text-leaf' : 'bg-blush text-pink-deep'}`}>
          {msg}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

/** Upload images to /api/admin/upload and manage an ordered list of URLs. */
export function ImageUploader({ value, onChange, multiple = true }: { value: string[]; onChange: (v: string[]) => void; multiple?: boolean }) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [drag, setDrag] = useState(false);

  async function upload(files: FileList | null) {
    if (!files?.length) return;
    setErr(''); setBusy(true);
    const added: string[] = [];
    for (const file of Array.from(files)) {
      const fd = new FormData();
      fd.append('files', file);
      const r = await fetch('/api/admin/upload', { method: 'POST', body: fd }).catch(() => null);
      const d = await r?.json().catch(() => null);
      if (!r?.ok || !d?.urls) {
        setErr(d?.error || `${file.name} could not be uploaded. Images must be under 4 MB.`);
        break;
      }
      added.push(...d.urls);
    }
    setBusy(false);
    if (added.length) onChange(multiple ? [...value, ...added] : [added[0]]);
  }
  const move = (i: number, dir: -1 | 1) => {
    const next = [...value];
    const j = i + dir;
    if (j < 0 || j >= next.length) return;
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {value.map((src, i) => (
          <motion.div layout key={src + i} className="group relative h-32 w-26 overflow-hidden rounded-none ring-1 ring-line" style={{ width: 104 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" className="h-full w-full object-cover" />
            {i === 0 && multiple && <span className="absolute left-1.5 top-1.5 rounded-full bg-ink px-2 py-0.5 text-[10px] text-cream">Cover</span>}
            <div className="absolute inset-x-0 bottom-0 flex justify-between bg-ink/70 p-1 opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100">
              {multiple && <button type="button" onClick={() => move(i, -1)} className="px-1.5 text-cream" aria-label="Move left">←</button>}
              <button type="button" onClick={() => onChange(value.filter((_, k) => k !== i))} className="px-1.5 text-xs text-cream" aria-label="Remove image">✕</button>
              {multiple && <button type="button" onClick={() => move(i, 1)} className="px-1.5 text-cream" aria-label="Move right">→</button>}
            </div>
          </motion.div>
        ))}
        {(multiple || value.length === 0) && (
          <button type="button" onClick={() => input.current?.click()}
            onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
            onDrop={(e) => { e.preventDefault(); setDrag(false); upload(e.dataTransfer.files); }}
            className={`grid h-32 place-items-center rounded-none border-2 border-dashed text-center text-xs text-muted transition ${drag ? 'border-pink bg-blush' : 'border-line hover:border-pink'}`} style={{ width: 104 }}>
            {busy ? 'Uploading…' : <span>＋<br />Add image<br /><span className="opacity-70">or drop here</span></span>}
          </button>
        )}
      </div>
      <input ref={input} type="file" accept="image/*" multiple={multiple} hidden onChange={(e) => { upload(e.target.files); e.target.value = ''; }} />
      {err && <p className="mt-2 text-xs text-pink-deep">{err}</p>}
    </div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const c: Record<string, string> = {
    placed: 'bg-gold/20 text-gold-deep', confirmed: 'bg-blue-100 text-blue-800', packed: 'bg-purple-100 text-purple-800',
    shipped: 'bg-pink/15 text-pink-deep', delivered: 'bg-leaf/15 text-leaf', cancelled: 'bg-ink/10 text-muted',
    paid: 'bg-leaf/15 text-leaf', pending: 'bg-gold/20 text-gold-deep', refunded: 'bg-ink/10 text-muted',
  };
  return <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium capitalize ${c[status] || 'bg-cream-2'}`}>{status}</span>;
}
