'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export function TrackForm({ defaultOrderNo = '', error = '' }: { defaultOrderNo?: string; error?: string }) {
  const [orderNo, setOrderNo] = useState(defaultOrderNo);
  const [email, setEmail] = useState('');
  const router = useRouter();
  return (
    <form className="card space-y-4 p-6 md:p-8"
      onSubmit={(e) => { e.preventDefault(); router.push(`/order/${encodeURIComponent(orderNo.trim().toUpperCase())}?email=${encodeURIComponent(email.trim())}`); }}>
      <label className="block"><span className="label">Order number</span><input className="input uppercase" required value={orderNo} onChange={(e) => setOrderNo(e.target.value)} placeholder="AVXXXXXX00" /></label>
      <label className="block"><span className="label">Email used at checkout</span><input className="input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
      {error && <p className="text-sm text-pink-deep" role="alert">{error}</p>}
      <button className="btn w-full">Track order</button>
    </form>
  );
}
