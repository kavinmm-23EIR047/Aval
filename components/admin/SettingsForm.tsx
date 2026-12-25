'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { api, Field, ImageUploader, Notice, Toggle } from './ui';

const parseList = (v: string): string[] => { try { const a = JSON.parse(v || '[]'); return Array.isArray(a) ? a.filter((x) => typeof x === 'string') : []; } catch { return []; } };

export function SettingsForm({ initial }: { initial: Record<string, string> }) {
  const [s, setS] = useState(initial);
  const [msg, setMsg] = useState({ text: '', ok: true });
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const v = (k: string) => s[k] ?? '';
  const up = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setS({ ...s, [k]: e.target.value });

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const r = await api('PUT', '/api/admin/settings', s);
    setBusy(false);
    setMsg(r.ok ? { text: 'Settings saved — the store is updated', ok: true } : { text: r.data.error || 'Failed', ok: false });
    if (r.ok) router.refresh();
  }

  return (
    <form onSubmit={save} className="mt-8 space-y-6">
      <section className="card grid gap-4 p-6 sm:grid-cols-2">
        <h2 className="text-2xl sm:col-span-2">Brand & home page</h2>
        <Field label="Store name"><input className="input" value={v('store_name')} onChange={up('store_name')} /></Field>
        <Field label="Tagline"><input className="input" value={v('tagline')} onChange={up('tagline')} /></Field>
        <Field label="Announcement bar" className="sm:col-span-2" hint="Scrolls across the top of every page. Leave empty to hide."><input className="input" value={v('announcement')} onChange={up('announcement')} /></Field>
        <Field label="Hero headline" className="sm:col-span-2"><input className="input" value={v('hero_title')} onChange={up('hero_title')} /></Field>
        <Field label="Hero sub-text" className="sm:col-span-2"><textarea className="input min-h-20" value={v('hero_subtitle')} onChange={up('hero_subtitle')} /></Field>
        <p className="text-sm font-semibold sm:col-span-2">Home page conversation (the four illustrated women say these in turn)</p>
        <Field label="Sarees"><input className="input" maxLength={70} value={v('hero_line_1')} onChange={up('hero_line_1')} /></Field>
        <Field label="Kurtis"><input className="input" maxLength={70} value={v('hero_line_2')} onChange={up('hero_line_2')} /></Field>
        <Field label="Salwar Sets"><input className="input" maxLength={70} value={v('hero_line_3')} onChange={up('hero_line_3')} /></Field>
        <Field label="Co-ords"><input className="input" maxLength={70} value={v('hero_line_4')} onChange={up('hero_line_4')} /></Field>
        <Field label="Brand story" className="sm:col-span-2"><textarea className="input min-h-32" value={v('story')} onChange={up('story')} /></Field>
      </section>

      <section className="card grid gap-4 p-6 sm:grid-cols-2">
        <h2 className="text-2xl sm:col-span-2">Shipping & payments</h2>
        <Field label="Shipping fee (₹)"><input className="input" type="number" min={0} value={v('shipping_fee')} onChange={up('shipping_fee')} /></Field>
        <Field label="Free shipping above (₹)" hint="0 = never free"><input className="input" type="number" min={0} value={v('free_shipping_min')} onChange={up('free_shipping_min')} /></Field>
        <Toggle checked={v('cod_enabled') === '1'} onChange={(x) => setS({ ...s, cod_enabled: x ? '1' : '0' })} label="Cash on delivery" />
        <Toggle checked={v('online_enabled') === '1'} onChange={(x) => setS({ ...s, online_enabled: x ? '1' : '0' })} label="UPI / Card (payment link)" />
      </section>

      <section className="card grid gap-4 p-6 sm:grid-cols-2">
        <h2 className="text-2xl sm:col-span-2">Contact</h2>
        <Field label="Email"><input className="input" value={v('contact_email')} onChange={up('contact_email')} /></Field>
        <Field label="Support email"><input className="input" value={v('support_email')} onChange={up('support_email')} /></Field>
        <Field label="Phone"><input className="input" value={v('contact_phone')} onChange={up('contact_phone')} /></Field>
        <Field label="Second phone"><input className="input" value={v('contact_phone_2')} onChange={up('contact_phone_2')} /></Field>
        <Field label="WhatsApp number" hint="With country code, digits only — e.g. 919876543210"><input className="input" value={v('whatsapp')} onChange={up('whatsapp')} /></Field>
        <Field label="Instagram URL"><input className="input" value={v('instagram')} onChange={up('instagram')} /></Field>
        <Field label="Featured Instagram reel" hint="Paste a reel link, or a video file path like /assets/reel.mp4. Empty = hide."><input className="input" value={v('instagram_reel')} onChange={up('instagram_reel')} /></Field>
        <Field label="Inside the boutique reel" hint="Optional second reel shown alongside the boutique section. Empty = hide."><input className="input" value={v('instagram_reel_2')} onChange={up('instagram_reel_2')} /></Field>
        <div className="sm:col-span-2">
          <span className="label">Instagram grid photos</span>
          <p className="mb-3 text-xs text-muted">Upload product photos (square works best). Each one links to your Instagram. With none, the illustrations show.</p>
          <ImageUploader value={parseList(v('instagram_images'))} onChange={(list) => setS({ ...s, instagram_images: JSON.stringify(list) })} />
        </div>
        <Field label="Address" className="sm:col-span-2"><input className="input" value={v('address')} onChange={up('address')} /></Field>
        <Field label="GSTIN" hint="Shown in the footer and Terms of Use. Leave empty to hide."><input className="input" value={v('gstin')} onChange={up('gstin')} /></Field>
        <Field label="Map location" className="sm:col-span-2" hint="What the map searches for. Paste the shop's name as listed on Google Maps, or coordinates like 11.0420, 76.9630. Empty = use the address."><input className="input" value={v('map_query')} onChange={up('map_query')} /></Field>
        <p className="text-sm font-semibold sm:col-span-2">Google reviews</p>
        <Field label="Google rating" hint="e.g. 4.8"><input className="input" value={v('google_rating')} onChange={up('google_rating')} /></Field>
        <Field label="Number of reviews"><input className="input" value={v('google_review_count')} onChange={up('google_review_count')} /></Field>
        <Field label="Star breakdown" hint="How many 5,4,3,2,1-star reviews, e.g. 27,5,0,0,0"><input className="input" value={v('google_rating_breakdown')} onChange={up('google_rating_breakdown')} /></Field>
        <Field label="Google Maps link"><input className="input" value={v('maps_url')} onChange={up('maps_url')} /></Field>
        <Field label="“See all reviews” link"><input className="input" value={v('google_reviews_url')} onChange={up('google_reviews_url')} /></Field>
        <Field label="“Write a review” link" hint="From Google Business Profile → Ask for reviews (g.page/r/…/review)"><input className="input" value={v('google_write_review_url')} onChange={up('google_write_review_url')} /></Field>
        <Field label="Customer reviews" className="sm:col-span-2" hint="One per line: Name | Label (e.g. Local Guide) | Review. Copy real reviews only.">
          <textarea className="input min-h-36 font-mono text-[13px]" value={v('reviews')} onChange={up('reviews')} />
        </Field>
      </section>

      <div className="sticky bottom-4 z-10 flex items-center gap-4 rounded-none bg-paper/90 p-3 shadow-lg ring-1 ring-line backdrop-blur">
        <button className="btn" disabled={busy}>{busy ? 'Saving…' : 'Save settings'}</button>
        <div className="flex-1"><Notice msg={msg.text} ok={msg.ok} /></div>
      </div>
    </form>
  );
}

export function PasswordForm({ email }: { email: string }) {
  const [f, setF] = useState({ email, currentPassword: '', newPassword: '' });
  const [msg, setMsg] = useState({ text: '', ok: true });
  async function save(e: React.FormEvent) {
    e.preventDefault();
    const r = await api('PUT', '/api/admin/settings', f);
    setMsg(r.ok ? { text: 'Admin login updated.', ok: true } : { text: r.data.error || 'Failed', ok: false });
    if (r.ok) setF({ ...f, currentPassword: '', newPassword: '' });
  }
  return (
    <form onSubmit={save} className="card mt-10 grid gap-4 p-6 sm:grid-cols-3">
      <h2 className="text-2xl sm:col-span-3">Admin login</h2>
      <Field label="Admin email"><input className="input" type="email" required value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} autoComplete="username" /></Field>
      <Field label="Current password"><input className="input" type="password" required value={f.currentPassword} onChange={(e) => setF({ ...f, currentPassword: e.target.value })} autoComplete="current-password" /></Field>
      <Field label="New password" hint="At least 8 characters"><input className="input" type="password" required minLength={8} value={f.newPassword} onChange={(e) => setF({ ...f, newPassword: e.target.value })} autoComplete="new-password" /></Field>
      <div className="sm:col-span-3"><Notice msg={msg.text} ok={msg.ok} /></div>
      <button className="btn btn-ghost w-fit">Update login</button>
    </form>
  );
}
