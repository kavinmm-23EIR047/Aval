'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { api, Field, ImageUploader, Notice, Toggle } from './ui';
import { slugify } from '@/lib/format';

export type ProductInput = {
  id?: number; name: string; slug: string; description: string; details: string; categoryId: number | null;
  price: number; comparePrice: number; stock: number; sizes: string[]; colors: { name: string; hex: string }[];
  images: string[]; tags: string; featured: boolean; isNew: boolean; active: boolean;
};

const SIZE_PRESETS = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', 'Free Size'];

export function ProductForm({ initial, categories }: { initial?: ProductInput; categories: { id: number; name: string }[] }) {
  const [p, setP] = useState<ProductInput>(initial || {
    name: '', slug: '', description: '', details: '', categoryId: categories[0]?.id ?? null, price: 0, comparePrice: 0, stock: 10,
    sizes: ['S', 'M', 'L', 'XL'], colors: [], images: [], tags: '', featured: false, isNew: true, active: true,
  });
  const [slugTouched, setSlugTouched] = useState(!!initial);
  const [customSize, setCustomSize] = useState('');
  const [msg, setMsg] = useState({ text: '', ok: true });
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const set = <K extends keyof ProductInput>(k: K, v: ProductInput[K]) => setP((x) => ({ ...x, [k]: v }));

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setMsg({ text: '', ok: true });
    const r = initial?.id ? await api('PUT', `/api/admin/products/${initial.id}`, p) : await api<{ id: number }>('POST', '/api/admin/products', p);
    setBusy(false);
    if (!r.ok) return setMsg({ text: r.data.error || 'Could not save', ok: false });
    if (!initial?.id) { router.push(`/admin/products/${(r.data as { id: number }).id}?created=1`); return; }
    setMsg({ text: 'Saved', ok: true });
    router.refresh();
  }

  const toggleSize = (s: string) => set('sizes', p.sizes.includes(s) ? p.sizes.filter((x) => x !== s) : [...p.sizes, s]);
  const off = p.comparePrice > p.price && p.price > 0 ? Math.round(((p.comparePrice - p.price) / p.comparePrice) * 100) : 0;

  return (
    <form onSubmit={save} className="grid gap-6 xl:grid-cols-[1fr_340px]">
      <div className="space-y-6">
        <section className="card space-y-4 p-6">
          <Field label="Product name">
            <input className="input" required value={p.name} onChange={(e) => { set('name', e.target.value); if (!slugTouched) set('slug', slugify(e.target.value)); }} />
          </Field>
          <Field label="URL slug" hint={`aval.in/product/${p.slug || '…'}`}>
            <input className="input" value={p.slug} onChange={(e) => { setSlugTouched(true); set('slug', slugify(e.target.value)); }} />
          </Field>
          <Field label="Description"><textarea className="input min-h-32" value={p.description} onChange={(e) => set('description', e.target.value)} /></Field>
          <Field label="Details & care" hint="One per line, e.g. “Fabric: Pure cotton”"><textarea className="input min-h-24" value={p.details} onChange={(e) => set('details', e.target.value)} /></Field>
        </section>

        <section className="card p-6">
          <h2 className="mb-1 text-2xl">Images</h2>
          <p className="mb-4 text-xs text-muted">The first image is the cover; the second shows on hover. JPG, PNG or WEBP up to 8 MB.</p>
          <ImageUploader value={p.images} onChange={(v) => set('images', v)} />
        </section>

        <section className="card grid gap-4 p-6 sm:grid-cols-3">
          <Field label="Price (₹)"><input className="input" type="number" min={0} required value={p.price || ''} onChange={(e) => set('price', Number(e.target.value))} /></Field>
          <Field label="Compare-at price (₹)" hint={off ? `Shows as ${off}% off` : 'Optional — original price'}><input className="input" type="number" min={0} value={p.comparePrice || ''} onChange={(e) => set('comparePrice', Number(e.target.value))} /></Field>
          <Field label="Stock"><input className="input" type="number" min={0} value={p.stock} onChange={(e) => set('stock', Number(e.target.value))} /></Field>
        </section>

        <section className="card space-y-5 p-6">
          <div>
            <h2 className="mb-3 text-2xl">Sizes</h2>
            <div className="flex flex-wrap gap-2">
              {[...new Set([...SIZE_PRESETS, ...p.sizes])].map((s) => (
                <button type="button" key={s} className="chip" data-active={p.sizes.includes(s)} onClick={() => toggleSize(s)}>{s}</button>
              ))}
              <span className="flex gap-1">
                <input className="input w-28 !rounded-full !py-1.5" placeholder="Custom" value={customSize} onChange={(e) => setCustomSize(e.target.value)} aria-label="Custom size" />
                <button type="button" className="chip" onClick={() => { if (customSize.trim()) { set('sizes', [...p.sizes, customSize.trim()]); setCustomSize(''); } }}>Add</button>
              </span>
            </div>
          </div>
          <div>
            <h2 className="mb-3 text-2xl">Colours</h2>
            <div className="space-y-2">
              {p.colors.map((c, i) => (
                <div key={i} className="flex items-center gap-2">
                  <input type="color" value={c.hex || '#D46BAE'} onChange={(e) => set('colors', p.colors.map((x, k) => (k === i ? { ...x, hex: e.target.value } : x)))} className="h-10 w-12 cursor-pointer rounded-xs border border-line" aria-label="Colour swatch" />
                  <input className="input !py-2" value={c.name} placeholder="Colour name" onChange={(e) => set('colors', p.colors.map((x, k) => (k === i ? { ...x, name: e.target.value } : x)))} />
                  <button type="button" onClick={() => set('colors', p.colors.filter((_, k) => k !== i))} className="px-2 text-pink-deep" aria-label="Remove colour">✕</button>
                </div>
              ))}
              <button type="button" className="chip" onClick={() => set('colors', [...p.colors, { name: '', hex: '#D46BAE' }])}>＋ Add colour</button>
            </div>
          </div>
        </section>
      </div>

      <aside className="space-y-6 xl:sticky xl:top-6 xl:self-start">
        <section className="card space-y-4 p-6">
          <h2 className="text-2xl">Organise</h2>
          <Field label="Category">
            <select className="input" value={p.categoryId ?? ''} onChange={(e) => set('categoryId', e.target.value ? Number(e.target.value) : null)}>
              <option value="">— None —</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </Field>
          <Field label="Search tags" hint="Comma separated — helps customers find it"><input className="input" value={p.tags} onChange={(e) => set('tags', e.target.value)} /></Field>
          <div className="flex flex-col gap-3 pt-2">
            <Toggle checked={p.active} onChange={(v) => set('active', v)} label="Visible in store" />
            <Toggle checked={p.featured} onChange={(v) => set('featured', v)} label="Featured on home page" />
            <Toggle checked={p.isNew} onChange={(v) => set('isNew', v)} label="Mark as new arrival" />
          </div>
        </section>
        <Notice msg={msg.text} ok={msg.ok} />
        <button className="btn w-full" disabled={busy}>{busy ? 'Saving…' : initial?.id ? 'Save changes' : 'Create product'}</button>
        <Link href="/admin/products" className="block text-center text-sm text-muted hover:text-ink">← Back to products</Link>
      </aside>
    </form>
  );
}
