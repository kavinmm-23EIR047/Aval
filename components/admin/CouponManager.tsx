'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { api, Field, Modal, Notice, Toggle } from './ui';
import { inr } from '@/lib/format';

type Coupon = {
  id?: number; code: string; description: string; type: 'percent' | 'fixed'; value: number; minOrder: number;
  maxDiscount: number; usageLimit: number; usedCount?: number; expiresAt: string; active: boolean;
};
const EMPTY: Coupon = { code: '', description: '', type: 'percent', value: 10, minOrder: 0, maxDiscount: 0, usageLimit: 0, expiresAt: '', active: true };

export function CouponManager({ coupons }: { coupons: Coupon[] }) {
  const [edit, setEdit] = useState<Coupon | null>(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const today = new Date().toISOString().slice(0, 10);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!edit) return;
    setBusy(true); setErr('');
    const r = edit.id ? await api('PUT', `/api/admin/coupons/${edit.id}`, edit) : await api('POST', '/api/admin/coupons', edit);
    setBusy(false);
    if (!r.ok) return setErr(r.data.error || 'Could not save');
    setEdit(null); router.refresh();
  }
  async function quickToggle(c: Coupon, active: boolean) {
    const r = await api('PUT', `/api/admin/coupons/${c.id}`, { ...c, active });
    if (r.ok) router.refresh(); else alert(r.data.error);
  }
  async function del(c: Coupon) {
    if (!confirm(`Delete coupon ${c.code}?`)) return;
    const r = await api('DELETE', `/api/admin/coupons/${c.id}`);
    if (r.ok) router.refresh(); else alert(r.data.error);
  }
  const state = (c: Coupon) =>
    !c.active ? 'Paused' : c.expiresAt && c.expiresAt < today ? 'Expired' : c.usageLimit && (c.usedCount ?? 0) >= c.usageLimit ? 'Used up' : 'Active';

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="eyebrow">Marketing</p><h1 className="mt-1 text-5xl text-leaf">Coupons</h1></div>
        <button className="btn" onClick={() => { setErr(''); setEdit({ ...EMPTY }); }}>＋ New coupon</button>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {coupons.map((c, i) => {
          const st = state(c);
          return (
            <motion.div key={c.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className={`card relative overflow-hidden p-6 ${st === 'Active' ? '' : 'opacity-70'}`}>
              {/* ticket notches */}
              <span className="absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-cream ring-1 ring-line" />
              <span className="absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-cream ring-1 ring-line" />
              <div className="flex items-start justify-between">
                <p className="rounded-xs border-2 border-dashed border-gold px-3 py-1 font-mono text-lg font-semibold tracking-[.15em]">{c.code}</p>
                <span className={`rounded-full px-2.5 py-1 text-xs ${st === 'Active' ? 'bg-leaf/15 text-leaf' : 'bg-ink/10 text-muted'}`}>{st}</span>
              </div>
              <p className="mt-4 font-display text-4xl text-pink-deep">{c.type === 'percent' ? `${c.value}% off` : `${inr(c.value)} off`}</p>
              <p className="mt-1 text-sm text-muted">{c.description || '—'}</p>
              <ul className="mt-4 space-y-1 text-xs text-muted">
                <li>Min. order: {c.minOrder ? inr(c.minOrder) : 'none'}{c.type === 'percent' && c.maxDiscount ? ` · Max discount ${inr(c.maxDiscount)}` : ''}</li>
                <li>Used {c.usedCount ?? 0}{c.usageLimit ? ` / ${c.usageLimit}` : ' times (unlimited)'}</li>
                <li>{c.expiresAt ? `Expires ${new Date(c.expiresAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}` : 'No expiry'}</li>
              </ul>
              <div className="mt-5 flex items-center justify-between border-t border-dashed border-line pt-4">
                <Toggle checked={c.active} onChange={(v) => quickToggle(c, v)} label="Active" />
                <div className="space-x-4 text-sm">
                  <button className="text-leaf hover:underline" onClick={() => { setErr(''); setEdit(c); }}>Edit</button>
                  <button className="text-pink-deep hover:underline" onClick={() => del(c)}>Delete</button>
                </div>
              </div>
            </motion.div>
          );
        })}
        {coupons.length === 0 && <p className="text-muted">No coupons yet.</p>}
      </div>

      <Modal open={!!edit} onClose={() => setEdit(null)} title={edit?.id ? 'Edit coupon' : 'New coupon'}>
        {edit && (
          <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
            <Field label="Code" className="sm:col-span-2"><input className="input font-mono uppercase tracking-widest" required value={edit.code} onChange={(e) => setEdit({ ...edit, code: e.target.value.toUpperCase().replace(/\s/g, '') })} /></Field>
            <Field label="Description (shown to customers)" className="sm:col-span-2"><input className="input" value={edit.description} onChange={(e) => setEdit({ ...edit, description: e.target.value })} /></Field>
            <Field label="Discount type">
              <select className="input" value={edit.type} onChange={(e) => setEdit({ ...edit, type: e.target.value as Coupon['type'] })}>
                <option value="percent">Percentage (%)</option><option value="fixed">Fixed amount (₹)</option>
              </select>
            </Field>
            <Field label={edit.type === 'percent' ? 'Percent off' : 'Amount off (₹)'}><input className="input" type="number" min={1} max={edit.type === 'percent' ? 100 : undefined} required value={edit.value} onChange={(e) => setEdit({ ...edit, value: Number(e.target.value) })} /></Field>
            <Field label="Minimum order (₹)"><input className="input" type="number" min={0} value={edit.minOrder} onChange={(e) => setEdit({ ...edit, minOrder: Number(e.target.value) })} /></Field>
            {edit.type === 'percent'
              ? <Field label="Max discount (₹)" hint="0 = no cap"><input className="input" type="number" min={0} value={edit.maxDiscount} onChange={(e) => setEdit({ ...edit, maxDiscount: Number(e.target.value) })} /></Field>
              : <div />}
            <Field label="Usage limit" hint="Total redemptions. 0 = unlimited"><input className="input" type="number" min={0} value={edit.usageLimit} onChange={(e) => setEdit({ ...edit, usageLimit: Number(e.target.value) })} /></Field>
            <Field label="Expires on" hint="Leave empty for no expiry"><input className="input" type="date" value={edit.expiresAt} onChange={(e) => setEdit({ ...edit, expiresAt: e.target.value })} /></Field>
            <div className="sm:col-span-2"><Toggle checked={edit.active} onChange={(v) => setEdit({ ...edit, active: v })} label="Active" /></div>
            <div className="sm:col-span-2"><Notice msg={err} ok={false} /></div>
            <button className="btn sm:col-span-2" disabled={busy}>{busy ? 'Saving…' : 'Save coupon'}</button>
          </form>
        )}
      </Modal>
    </>
  );
}
