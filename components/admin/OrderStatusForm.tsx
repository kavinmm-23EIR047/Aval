'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { api, Notice } from './ui';
import { ORDER_STATUSES } from '@/lib/format';

export function OrderStatusForm({ id, status, paymentStatus, paymentMethod }: { id: number; status: string; paymentStatus: string; paymentMethod: string }) {
  const [s, setS] = useState(status);
  const [pay, setPay] = useState(paymentStatus);
  const [msg, setMsg] = useState({ text: '', ok: true });
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function save() {
    if (s === 'cancelled' && status !== 'cancelled' && !confirm('Cancel this order? Stock will be returned to inventory.')) return;
    setBusy(true);
    const r = await api('PUT', `/api/admin/orders/${id}`, { status: s, paymentStatus: pay });
    setBusy(false);
    setMsg(r.ok ? { text: 'Order updated', ok: true } : { text: r.data.error || 'Failed', ok: false });
    if (r.ok) router.refresh();
  }

  return (
    <aside className="card h-fit space-y-5 p-6 lg:sticky lg:top-6">
      <h2 className="text-2xl">Fulfilment</h2>
      <ol className="space-y-1.5">
        {ORDER_STATUSES.map((st) => (
          <li key={st}>
            <button type="button" onClick={() => setS(st)} aria-pressed={s === st}
              className={`relative flex w-full items-center gap-3 rounded-xs px-3 py-2.5 text-left text-sm capitalize transition ${s === st ? 'text-cream' : 'hover:bg-cream-2'}`}>
              {s === st && <motion.span layoutId="status-pill" className={`absolute inset-0 rounded-xs ${st === 'cancelled' ? 'bg-pink-deep' : 'bg-leaf'}`} />}
              <span className={`relative h-2.5 w-2.5 rounded-full ${s === st ? 'bg-cream' : 'bg-line'}`} />
              <span className="relative">{st}</span>
            </button>
          </li>
        ))}
      </ol>
      <label className="block">
        <span className="label">Payment ({paymentMethod === 'cod' ? 'Cash on delivery' : 'UPI / Card link'})</span>
        <select className="input" value={pay} onChange={(e) => setPay(e.target.value)}>
          <option value="pending">Pending</option><option value="paid">Paid</option><option value="refunded">Refunded</option>
        </select>
      </label>
      <Notice msg={msg.text} ok={msg.ok} />
      <button onClick={save} className="btn w-full" disabled={busy || (s === status && pay === paymentStatus)}>{busy ? 'Saving…' : 'Update order'}</button>
    </aside>
  );
}
