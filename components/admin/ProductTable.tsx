'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { api, Toggle } from './ui';
import { inr } from '@/lib/format';

type Row = { id: number; name: string; slug: string; price: number; stock: number; active: boolean; featured: boolean; isNew: boolean; image: string; categoryId: number | null; category: string };

export function ProductTable({ products, categories }: { products: Row[]; categories: { id: number; name: string }[] }) {
  const [rows, setRows] = useState(products);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('');
  const [stockFilter, setStockFilter] = useState('');
  const router = useRouter();

  const view = useMemo(() => rows.filter((r) =>
    (!q || r.name.toLowerCase().includes(q.toLowerCase())) &&
    (!cat || String(r.categoryId) === cat) &&
    (!stockFilter || (stockFilter === 'low' ? r.stock > 0 && r.stock <= 5 : r.stock === 0))
  ), [rows, q, cat, stockFilter]);

  async function patch(id: number, data: Partial<Row>) {
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...data } : r)));
    const r = await api('PUT', `/api/admin/products/${id}`, { partial: true, ...data });
    if (!r.ok) { alert(r.data.error); router.refresh(); }
  }
  async function del(row: Row) {
    if (!confirm(`Delete “${row.name}”? This cannot be undone. (Tip: switch it off instead to hide it.)`)) return;
    const r = await api('DELETE', `/api/admin/products/${row.id}`);
    if (r.ok) setRows((rs) => rs.filter((x) => x.id !== row.id)); else alert(r.data.error);
  }

  return (
    <div className="mt-8">
      <div className="flex flex-wrap gap-3">
        <input className="input max-w-xs !py-2.5" placeholder="Search products…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search products" />
        <select className="input w-auto !py-2.5" value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Filter by category">
          <option value="">All categories</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <select className="input w-auto !py-2.5" value={stockFilter} onChange={(e) => setStockFilter(e.target.value)} aria-label="Filter by stock">
          <option value="">Any stock</option><option value="low">Low stock (≤5)</option><option value="out">Out of stock</option>
        </select>
        <p className="ml-auto self-center text-sm text-muted">{view.length} of {rows.length}</p>
      </div>

      <div className="card mt-5 overflow-x-auto">
        <table className="w-full min-w-[820px] text-sm">
          <thead className="bg-cream-2/60 text-left text-xs uppercase tracking-wider text-muted">
            <tr><th className="px-5 py-3">Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Visible</th><th>Featured</th><th>New</th><th className="px-5 text-right">Actions</th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            <AnimatePresence initial={false}>
              {view.map((r) => (
                <motion.tr key={r.id} layout exit={{ opacity: 0 }} className="hover:bg-cream-2/40">
                  <td className="px-5 py-3">
                    <Link href={`/admin/products/${r.id}`} className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={r.image} alt="" className="h-14 w-11 rounded-xs object-cover ring-1 ring-line" />
                      <span className="font-medium hover:text-pink-deep">{r.name}</span>
                    </Link>
                  </td>
                  <td className="text-muted">{r.category}</td>
                  <td className="tabular-nums">{inr(r.price)}</td>
                  <td>
                    <input type="number" min={0} defaultValue={r.stock} aria-label={`Stock for ${r.name}`}
                      onBlur={(e) => Number(e.target.value) !== r.stock && patch(r.id, { stock: Math.max(0, Number(e.target.value)) })}
                      className={`w-20 rounded-xs border px-2 py-1.5 tabular-nums ${r.stock === 0 ? 'border-pink-deep text-pink-deep' : r.stock <= 5 ? 'border-gold' : 'border-line'} bg-paper`} />
                  </td>
                  <td><Toggle checked={r.active} onChange={(v) => patch(r.id, { active: v })} /></td>
                  <td><Toggle checked={r.featured} onChange={(v) => patch(r.id, { featured: v })} /></td>
                  <td><Toggle checked={r.isNew} onChange={(v) => patch(r.id, { isNew: v })} /></td>
                  <td className="space-x-3 px-5 text-right">
                    <Link href={`/product/${r.slug}`} target="_blank" className="text-muted hover:text-ink">View</Link>
                    <Link href={`/admin/products/${r.id}`} className="text-leaf hover:underline">Edit</Link>
                    <button onClick={() => del(r)} className="text-pink-deep hover:underline">Delete</button>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
        {view.length === 0 && <p className="p-8 text-center text-muted">No products match.</p>}
      </div>
    </div>
  );
}
