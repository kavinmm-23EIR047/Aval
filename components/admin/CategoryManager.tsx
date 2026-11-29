'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { api, Field, ImageUploader, Modal, Notice, Toggle } from './ui';
import { slugify } from '@/lib/format';

type Cat = { id?: number; name: string; slug: string; description: string; image: string; sortOrder: number; active: boolean; count?: number };
const EMPTY: Cat = { name: '', slug: '', description: '', image: '', sortOrder: 0, active: true };

export function CategoryManager({ categories }: { categories: Cat[] }) {
  const [edit, setEdit] = useState<Cat | null>(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!edit) return;
    setBusy(true); setErr('');
    const r = edit.id ? await api('PUT', `/api/admin/categories/${edit.id}`, edit) : await api('POST', '/api/admin/categories', edit);
    setBusy(false);
    if (!r.ok) return setErr(r.data.error || 'Could not save');
    setEdit(null); router.refresh();
  }
  async function del(c: Cat) {
    if (!confirm(`Delete “${c.name}”? Its ${c.count ?? 0} products will stay but become uncategorised.`)) return;
    const r = await api('DELETE', `/api/admin/categories/${c.id}`);
    if (r.ok) router.refresh(); else alert(r.data.error);
  }

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="eyebrow">Catalogue</p><h1 className="mt-1 text-5xl text-leaf">Categories</h1></div>
        <button className="btn" onClick={() => { setErr(''); setEdit({ ...EMPTY, sortOrder: categories.length }); }}>＋ Add category</button>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {categories.map((c, i) => (
          <motion.div key={c.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} className="card overflow-hidden">
            <div className="relative aspect-[4/3] bg-cream-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {c.image && <img src={c.image} alt="" className="h-full w-full object-cover" />}
              {!c.active && <span className="absolute left-3 top-3 rounded-full bg-ink px-2.5 py-1 text-xs text-cream">Hidden</span>}
            </div>
            <div className="p-4">
              <p className="font-display text-2xl">{c.name}</p>
              <p className="text-xs text-muted">/{c.slug} · {c.count} products · order {c.sortOrder}</p>
              <div className="mt-3 flex gap-4 text-sm">
                <button className="text-leaf hover:underline" onClick={() => { setErr(''); setEdit(c); }}>Edit</button>
                <button className="text-pink-deep hover:underline" onClick={() => del(c)}>Delete</button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <Modal open={!!edit} onClose={() => setEdit(null)} title={edit?.id ? 'Edit category' : 'New category'}>
        {edit && (
          <form onSubmit={save} className="space-y-4">
            <Field label="Name"><input className="input" required value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value, slug: edit.id ? edit.slug : slugify(e.target.value) })} /></Field>
            <Field label="Slug"><input className="input" value={edit.slug} onChange={(e) => setEdit({ ...edit, slug: slugify(e.target.value) })} /></Field>
            <Field label="Description"><textarea className="input min-h-20" value={edit.description} onChange={(e) => setEdit({ ...edit, description: e.target.value })} /></Field>
            <div><span className="label">Cover image</span><ImageUploader multiple={false} value={edit.image ? [edit.image] : []} onChange={(v) => setEdit({ ...edit, image: v[0] || '' })} /></div>
            <div className="flex items-end justify-between gap-4">
              <Field label="Display order" className="w-32"><input className="input" type="number" value={edit.sortOrder} onChange={(e) => setEdit({ ...edit, sortOrder: Number(e.target.value) })} /></Field>
              <Toggle checked={edit.active} onChange={(v) => setEdit({ ...edit, active: v })} label="Visible" />
            </div>
            <Notice msg={err} ok={false} />
            <button className="btn w-full" disabled={busy}>{busy ? 'Saving…' : 'Save category'}</button>
          </form>
        )}
      </Modal>
    </>
  );
}
