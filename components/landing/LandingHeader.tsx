'use client';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Wordmark } from '../illustrations/Wordmark';

const NAV = [
  { href: '/#about', label: 'About', note: 'who we are' },
  { href: '/#collections', label: 'Collections', note: 'six edits' },
  { href: '/#instagram', label: 'Instagram', note: 'new arrivals' },
  { href: '/#reviews', label: 'Reviews', note: 'in her words' },
  { href: '/#visit', label: 'Visit us', note: 'Coimbatore' },
];
const FACES = [
  '/assets/illustrations/look-saree.jpg',
  '/assets/illustrations/look-kurta.jpg',
  '/assets/illustrations/look-salwar-set.jpg',
  '/assets/illustrations/look-coords.jpg',
];

export function LandingHeader({ whatsappUrl, tel, instagramUrl = '', address = '' }: { whatsappUrl: string; tel: string; instagramUrl?: string; address?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);

  const contact = whatsappUrl || tel;

  return (
    <>
      <header className={`sticky top-0 z-50 border-b transition-colors duration-500 ${scrolled ? 'border-line bg-ivory/90 backdrop-blur-md' : 'border-transparent bg-ivory'}`}>
        <div className={`container-x grid grid-cols-[1fr_auto_1fr] items-center gap-4 transition-[height] duration-500 ${scrolled ? 'h-16' : 'h-20 xl:h-24'}`}>
          {/* left: menu (phones) / first sections (desktop) */}
          <div className="flex items-center">
            <button className="-ml-2 grid h-10 w-10 place-items-center lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}>
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M3.5 8h17M3.5 16h17" /></svg>
            </button>
            <nav className="hidden items-center gap-7 text-[14.5px] font-medium lg:flex" aria-label="Sections">
              {NAV.slice(0, 3).map((n) => <a key={n.href} href={n.href} className="link-u py-2">{n.label}</a>)}
            </nav>
          </div>

          {/* centre: logo */}
          <Link href="/" className="justify-self-center pt-2" aria-label="Aval Boutiques, back to top">
            <Wordmark size={scrolled ? 34 : 42} immediate />
          </Link>

          {/* right: remaining sections + WhatsApp */}
          <div className="flex items-center justify-end gap-7">
            <nav className="hidden items-center gap-7 text-[14.5px] font-medium lg:flex" aria-label="More sections">
              {NAV.slice(3).map((n) => <a key={n.href} href={n.href} className="link-u py-2">{n.label}</a>)}
            </nav>
            {contact && (
              <a href={contact} target={whatsappUrl ? '_blank' : undefined} rel="noreferrer" aria-label={whatsappUrl ? 'Chat on WhatsApp' : 'Call us'}
                className="btn btn-sm !px-3 sm:!px-4">
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.5-.3Z" /></svg>
                <span className="hidden sm:inline">{whatsappUrl ? 'WhatsApp' : 'Call us'}</span>
              </a>
            )}
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div role="dialog" aria-modal aria-label="Menu" className="fixed inset-0 z-[80] flex flex-col overflow-hidden bg-ivory lg:hidden"
            initial={{ clipPath: 'circle(0% at calc(100% - 2.5rem) 2.5rem)' }} animate={{ clipPath: 'circle(150% at calc(100% - 2.5rem) 2.5rem)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 2.5rem) 2.5rem)' }} transition={{ duration: 0.65, ease: [0.7, 0, 0.2, 1] }}>
            {/* soft bloom, like the logo poster */}
            <motion.svg aria-hidden viewBox="-50 -50 100 100" className="pointer-events-none absolute -right-24 -top-16 h-72 w-72"
              initial={{ rotate: -60, scale: 0.6, opacity: 0 }} animate={{ rotate: 0, scale: 1, opacity: 1 }} transition={{ delay: 0.25, duration: 1.1, ease: [0.2, 0.7, 0.2, 1] }}>
              {[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0 C -20 -8 -30 -40 -4 -44 C 20 -47 26 -24 12 -10 C 8 -5 4 -2 0 0Z" fill="#F7E2EE" />)}
              <circle r="5" fill="#FBF1D6" />
            </motion.svg>

            <div className="container-x relative flex h-20 shrink-0 items-center justify-between">
              <Wordmark size={34} immediate />
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="grid h-11 w-11 place-items-center rounded-full border border-pink/40 bg-ivory/80 text-pink backdrop-blur transition active:scale-95">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
              </button>
            </div>

            <nav className="container-x relative flex-1 overflow-y-auto pt-4" aria-label="Sections">
              <ol>
                {NAV.map((n, i) => (
                  <motion.li key={n.href} initial={{ opacity: 0, x: -28 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.22 + i * 0.06, duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}>
                    <a href={n.href} onClick={() => setOpen(false)} className="group flex items-baseline gap-4 py-3.5 active:opacity-70">
                      <span className="w-6 text-xs font-semibold tabular-nums text-gold-deep">0{i + 1}</span>
                      <span className="font-display text-[2.1rem] leading-none text-pink">{n.label}</span>
                      <span className="kicker ml-auto text-muted">{n.note}</span>
                    </a>
                  </motion.li>
                ))}
              </ol>

              {/* the four of her, small arch portraits */}
              <motion.div className="mt-6 flex items-end gap-2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.7 }}>
                {FACES.map((src, i) => (
                  <a key={src} href="/#collections" onClick={() => setOpen(false)} className="arch block flex-1 overflow-hidden border border-gold/60 bg-sandal" style={{ aspectRatio: '3 / 4', marginBottom: i % 2 ? 0 : 10 }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt="" className="h-full w-full object-cover object-top" />
                  </a>
                ))}
              </motion.div>
            </nav>

            <motion.div className="container-x relative shrink-0 border-t border-line pb-6 pt-4" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }}>
              {address && <p className="mb-3 text-[13px] leading-snug text-muted">{address}</p>}
              <div className="flex gap-2">
                {contact && (
                  <a href={contact} target={whatsappUrl ? '_blank' : undefined} rel="noreferrer" className="btn flex-1">
                    {whatsappUrl ? 'Chat on WhatsApp' : 'Call us'}
                  </a>
                )}
                {tel && whatsappUrl && (
                  <a href={tel} aria-label="Call Aval Boutiques" className="grid h-[3.25rem] w-[3.25rem] shrink-0 place-items-center rounded-xs border border-pink text-pink">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z" /></svg>
                  </a>
                )}
                {instagramUrl && (
                  <a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Aval Boutiques on Instagram" className="grid h-[3.25rem] w-[3.25rem] shrink-0 place-items-center rounded-xs border border-pink text-pink">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
