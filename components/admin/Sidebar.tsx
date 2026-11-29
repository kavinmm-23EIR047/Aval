'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Wordmark } from '../illustrations/Wordmark';

const NAV = [
  { href: '/admin', label: 'Dashboard', icon: 'M4 13h6V4H4v9Zm10 7h6V11h-6v9ZM4 20h6v-4H4v4Zm10-16v4h6V4h-6Z' },
  { href: '/admin/orders', label: 'Orders', icon: 'M5 8h14l-1 12H6L5 8Zm4 0a3 3 0 0 1 6 0' },
  { href: '/admin/products', label: 'Products', icon: 'M8 4 4 7l2 3 2-1v11h8V9l2 1 2-3-4-3c-1 1.5-2.5 2-4 2S9 5.5 8 4Z' },
  { href: '/admin/categories', label: 'Categories', icon: 'M4 5h7v7H4V5Zm9 0h7v7h-7V5ZM4 14h7v6H4v-6Zm9 0h7v6h-7v-6Z' },
  { href: '/admin/coupons', label: 'Coupons', icon: 'M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4V7Zm6 0v10' },
  { href: '/admin/customers', label: 'Customers', icon: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-6 9c1-3.5 3.5-5 6-5s5 1.5 6 5m1-9a3 3 0 1 0 0-6m2 15c-.5-2-1.5-3.5-3-4.3' },
  { href: '/admin/settings', label: 'Settings', icon: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm7-3 2-1-1-3-2 .2-1.5-1.5L17.7 4l-3-1-1 2h-2.4l-1-2-3 1 .2 2.7L6 8.2 4 8l-1 3 2 1v.1L3 13l1 3 2-.2 1.5 1.5-.2 2.7 3 1 1-2h2.4l1 2 3-1-.2-2.7 1.5-1.5 2 .2 1-3-2-1Z' },
];

export function Sidebar({ name }: { name: string }) {
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => (href === '/admin' ? path === '/admin' : path.startsWith(href));

  const body = (
    <div className="flex h-full flex-col">
      <Link href="/admin" className="px-3 pb-2 pt-4"><Wordmark size={36} /></Link>
      <p className="px-3 text-[11px] uppercase tracking-[.25em] text-gold-deep">Admin panel</p>
      <nav className="mt-8 flex flex-col gap-1">
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} onClick={() => setOpen(false)}
            className={`relative flex items-center gap-3 rounded-xs px-3 py-2.5 text-[14px] transition ${isActive(n.href) ? 'text-cream' : 'text-ink/80 hover:bg-cream-2'}`}>
            {isActive(n.href) && <motion.span layoutId="nav-active" className="absolute inset-0 -z-0 rounded-xs bg-ink" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
            <svg viewBox="0 0 24 24" className="relative h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"><path d={n.icon} /></svg>
            <span className="relative">{n.label}</span>
          </Link>
        ))}
      </nav>
      <div className="mt-auto space-y-3 px-3 pb-4">
        <Link href="/" target="_blank" className="block text-sm text-muted hover:text-ink">↗ View store</Link>
        <p className="text-xs text-muted">Signed in as {name}</p>
        <button className="text-sm text-pink-deep hover:underline" onClick={async () => {
          await fetch('/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'logout' }) });
          router.push('/admin/login'); router.refresh();
        }}>Sign out</button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 border-r border-line bg-paper px-3 lg:block">{body}</aside>
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-line bg-paper/90 px-4 py-3 backdrop-blur lg:hidden">
        <Wordmark size={28} />
        <button onClick={() => setOpen(true)} aria-label="Open menu" className="rounded-xs border border-line px-3 py-1.5 text-sm">Menu</button>
      </div>
      <AnimatePresence>
        {open && (
          <>
            <motion.div className="fixed inset-0 z-50 bg-ink/40 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
            <motion.aside className="fixed inset-y-0 left-0 z-50 w-64 bg-paper px-3 lg:hidden" initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', damping: 28, stiffness: 260 }}>
              {body}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
