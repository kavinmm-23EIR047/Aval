'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AnimatedSmiley } from './WelcomePortrait';
import { SparkleStar } from '../illustrations/Botanicals';

export function AuthForms({ next = '/account' }: { next?: string }) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [f, setF] = useState({ name: '', email: '', phone: '', password: '' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(''); setBusy(true);
    const r = await fetch('/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: mode, ...f }) });
    const d = await r.json();
    setBusy(false);
    if (!r.ok) return setErr(d.error);
    router.push(next);
    router.refresh();
  }

  return (
    <div className="card p-6 md:p-10">
      <div className="relative mb-8 grid grid-cols-2 rounded-xs bg-sandal p-1 text-sm font-medium">
        {(['login', 'register'] as const).map((m) => (
          <button key={m} type="button" onClick={() => { setMode(m); setErr(''); }} className="relative z-10 rounded-xs py-2.5">
            {mode === m && <motion.span layoutId="auth-pill" className="absolute inset-0 -z-10 rounded-xs bg-green" />}
            <span className={mode === m ? 'text-cream' : ''}>{m === 'login' ? 'Sign in' : 'Create account'}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.form key={mode} onSubmit={submit} initial={{ opacity: 0, x: mode === 'login' ? -20 : 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="space-y-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-ivory px-3 py-1">
              <AnimatedSmiley size={22} />
              <motion.span
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-script text-[1.45rem] leading-none text-berry"
              >
                {mode === 'login' ? 'Hello again!' : 'Hi & welcome!'}
              </motion.span>
              <SparkleStar size={11} />
            </div>
            <h1 className="font-display text-4xl text-leaf">{mode === 'login' ? 'Welcome back' : 'Join Aval'}</h1>
            <p className="text-sm text-muted">
              {mode === 'login'
                ? 'So happy to see you — sign in to check your bag, saved styles & orders.'
                : 'Create your Aval space for faster checkout and handpicked updates.'}
            </p>
          </div>
          {mode === 'register' && (
            <>
              <label className="block"><span className="label">Name</span><input className="input" required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" /></label>
              <label className="block"><span className="label">Phone (optional)</span><input className="input" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} autoComplete="tel" /></label>
            </>
          )}
          <label className="block"><span className="label">Email</span><input className="input" type="email" required value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} autoComplete="email" /></label>
          <label className="block"><span className="label">Password</span><input className="input" type="password" required minLength={6} value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} /></label>
          {err && <p className="text-sm text-pink-deep" role="alert">{err}</p>}
          <button className="btn w-full" disabled={busy}>{busy ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create my account'}</button>
        </motion.form>
      </AnimatePresence>
    </div>
  );
}

export function LogoutButton({ to = '/' }: { to?: string }) {
  const router = useRouter();
  return (
    <button className="btn btn-ghost" onClick={async () => {
      await fetch('/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'logout' }) });
      router.push(to); router.refresh();
    }}>Sign out</button>
  );
}
