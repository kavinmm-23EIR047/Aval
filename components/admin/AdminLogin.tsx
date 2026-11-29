'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { api, Notice } from './ui';

export function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(''); setBusy(true);
    const r = await api<{ user: { role: string } }>('POST', '/api/auth', { action: 'login', email, password });
    if (!r.ok) { setBusy(false); return setErr(r.data.error || 'Login failed'); }
    if (r.data.user.role !== 'admin') {
      await api('POST', '/api/auth', { action: 'logout' });
      setBusy(false);
      return setErr('This account does not have admin access.');
    }
    router.push('/admin'); router.refresh();
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <label className="block"><span className="label">Email</span><input className="input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" /></label>
      <label className="block"><span className="label">Password</span><input className="input" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" /></label>
      <Notice msg={err} ok={false} />
      <button className="btn w-full" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
    </form>
  );
}
