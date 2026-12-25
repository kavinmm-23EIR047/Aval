'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';

const OCCASIONS = ['Wedding', 'Festival', 'Office', 'Everyday', 'Gift'];
const SUPPORT_TOPICS = ['Return', 'Refund'];

/** Quick enquiry: tap what she’s looking for, and WhatsApp opens with the message written. Nothing is stored here. */
export function EnquiryForm({ whatsapp, collections }: { whatsapp: string; collections: string[] }) {
  const [name, setName] = useState('');
  const [picks, setPicks] = useState<string[]>([]);
  const [occasion, setOccasion] = useState('');
  const [topics, setTopics] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const [touched, setTouched] = useState(false);

  const toggle = (c: string) => setPicks((p) => (p.includes(c) ? p.filter((x) => x !== c) : [...p, c]));
  const toggleTopic = (t: string) => setTopics((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));
  const preview = [
    `Hi Aval Boutiques! I'm ${name.trim() || '…'}.`,
    picks.length > 0 && `I'm looking for ${picks.join(', ').toLowerCase()}.`,
    occasion && `It's for ${occasion === 'Gift' ? 'a gift' : `${occasion.toLowerCase()} wear`}.`,
    topics.length > 0 && `I have a question about a ${topics.join(' & ').toLowerCase()}.`,
    message.trim(),
  ].filter(Boolean) as string[];

  function send(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!name.trim()) return;
    window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(preview.join('\n'))}`, '_blank', 'noopener');
  }

  return (
    <form onSubmit={send} noValidate className="border border-line bg-paper p-5 shadow-[0_24px_60px_-40px_rgba(211,108,169,.6)] sm:p-7 md:p-9">
      <span className="kicker text-berry">Send an enquiry</span>
      <h3 className="mt-2 text-[1.7rem] font-medium leading-tight tracking-[-0.03em] text-green md:text-[2rem]">Ask us on WhatsApp</h3>
      <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">Tap what you like. We’ll write the message for you.</p>

      {/* name */}
      <label className="mt-7 block">
        <span className="text-[13px] font-semibold text-ink">Your name</span>
        <input className={`input mt-2 !h-12 ${touched && !name.trim() ? '!border-pink' : ''}`} value={name} onChange={(e) => setName(e.target.value)}
          autoComplete="name" placeholder="e.g. Priya" aria-invalid={touched && !name.trim()} />
        <AnimatePresence>
          {touched && !name.trim() && (
            <motion.span initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1.5 block text-xs text-pink-deep" role="alert">
              Please add your name so we know who we’re talking to.
            </motion.span>
          )}
        </AnimatePresence>
      </label>

      {/* collections */}
      <fieldset className="mt-6">
        <legend className="text-[13px] font-semibold text-ink">What are you looking for? <span className="font-normal text-muted">Pick any</span></legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {collections.map((c) => {
            const on = picks.includes(c);
            return (
              <button key={c} type="button" aria-pressed={on} onClick={() => toggle(c)}
                className={`inline-flex h-10 items-center gap-1.5 rounded-full border px-4 text-sm transition active:scale-95 ${on ? 'border-pink bg-pink text-ivory' : 'border-line bg-ivory text-ink hover:border-pink'}`}>
                {on && <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                {c}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* occasion */}
      <fieldset className="mt-6">
        <legend className="text-[13px] font-semibold text-ink">Occasion <span className="font-normal text-muted">Optional</span></legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {OCCASIONS.map((o) => {
            const on = occasion === o;
            return (
              <button key={o} type="button" aria-pressed={on} onClick={() => setOccasion(on ? '' : o)}
                className={`h-10 rounded-full border px-4 text-sm transition active:scale-95 ${on ? 'border-gold bg-gold text-ink' : 'border-line bg-ivory text-ink hover:border-gold'}`}>
                {o}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* return / refund */}
      <fieldset className="mt-6">
        <legend className="text-[13px] font-semibold text-ink">Need help with an order? <span className="font-normal text-muted">Optional</span></legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {SUPPORT_TOPICS.map((t) => {
            const on = topics.includes(t);
            return (
              <button key={t} type="button" aria-pressed={on} onClick={() => toggleTopic(t)}
                className={`inline-flex h-10 items-center gap-1.5 rounded-full border px-4 text-sm transition active:scale-95 ${on ? 'border-green bg-green text-ivory' : 'border-line bg-ivory text-ink hover:border-green'}`}>
                {on && <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                {t}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* message */}
      <label className="mt-6 block">
        <span className="text-[13px] font-semibold text-ink">Anything else? <span className="font-normal text-muted">Optional</span></span>
        <textarea className="input mt-2 min-h-24 resize-none" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Colour, size or budget" />
      </label>

      {/* live preview of the WhatsApp message */}
      <div className="mt-6 rounded-[14px] rounded-tl-none bg-pink-soft/75 px-4 py-3 text-[13.5px] leading-relaxed text-ink" aria-live="polite">
        <span className="kicker mb-1 !text-[10px] text-berry">Your message</span>
        {preview.map((l, i) => <span key={i} className="block">{l}</span>)}
      </div>

      <button className="btn mt-6 !h-14 w-full text-base">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.5-.3Z" /></svg>
        Send on WhatsApp
      </button>
      <p className="mt-3 text-center text-xs text-muted">Opens WhatsApp. Nothing is saved on this website.</p>
    </form>
  );
}
