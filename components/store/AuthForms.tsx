'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { setDemoUser } from '@/lib/client-store';

export function AuthForms({ next = '/account', onSuccess }: { next?: string; onSuccess?: () => void }) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [f, setF] = useState({ name: '', email: '', phone: '', password: '' });
  const router = useRouter();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const email = f.email.trim().toLowerCase();
    const fallbackName = email.split('@')[0] || 'Guest';
    setDemoUser({
      name: mode === 'register' && f.name.trim() ? f.name.trim() : fallbackName,
      email,
      phone: f.phone.trim(),
    });
    if (onSuccess) onSuccess();
    else router.push(next);
  }

  return (
    <div className="card p-6 md:p-10">
      <div className="relative mb-8 grid grid-cols-2 rounded-xs bg-sandal p-1 text-sm font-medium">
        {(['login', 'register'] as const).map((m) => (
          <button key={m} type="button" onClick={() => setMode(m)} className="relative z-10 rounded-xs py-2.5">
            {mode === m && <motion.span layoutId="auth-pill" className="absolute inset-0 -z-10 rounded-xs bg-ink" />}
            <span className={mode === m ? 'text-vanilla' : ''}>{m === 'login' ? 'Sign in' : 'Create account'}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.form key={mode} onSubmit={submit} initial={{ opacity: 0, x: mode === 'login' ? -20 : 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="space-y-4">
          <div className="space-y-1.5">
            <h1 className="text-4xl font-semibold text-ink">{mode === 'login' ? 'Welcome back' : 'Create account'}</h1>
            <p className="text-sm text-muted">
              {mode === 'login'
                ? 'Sign in to view your bag, saved pieces, and orders.'
                : 'Join Aval for faster checkout and order tracking.'}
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
          <button className="btn w-full">{mode === 'login' ? 'Sign in' : 'Create account'}</button>
        </motion.form>
      </AnimatePresence>
    </div>
  );
}

export function LogoutButton({ onLogout }: { onLogout?: () => void }) {
  return (
    <button className="btn btn-ghost" onClick={() => { setDemoUser(null); onLogout?.(); }}>
      Sign out
    </button>
  );
}
