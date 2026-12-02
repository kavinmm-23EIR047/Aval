'use client';
import Link from 'next/link';
import { Suspense, useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { fmtDate, inr } from '@/lib/format';
import { getDemoOrders, getDemoUser, type DemoOrder, type DemoUser } from '@/lib/client-store';
import { AuthForms, LogoutButton } from '@/components/store/AuthForms';
import { WelcomePortrait } from '@/components/store/WelcomePortrait';

function AccountContent() {
  const sp = useSearchParams();
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<DemoUser | null>(null);
  const [orders, setOrders] = useState<DemoOrder[]>([]);

  const sync = () => {
    setUser(getDemoUser());
    setOrders(getDemoOrders());
    setReady(true);
  };

  useEffect(() => {
    sync();
  }, []);

  if (!ready) return <div className="min-h-[60vh]" />;

  const next = sp.get('next');
  const safeNext = next && next.startsWith('/') && !next.startsWith('//') ? next : '';

  if (!user) {
    return (
      <div className="container-x grid max-w-5xl items-center gap-8 py-10 md:grid-cols-2 md:gap-10 md:py-14">
        <WelcomePortrait />
        <AuthForms
          next={safeNext || '/account'}
          onSuccess={() => {
            if (safeNext) router.push(safeNext);
            else sync();
          }}
        />
      </div>
    );
  }

  return (
    <div className="container-x max-w-4xl py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="t-kicker">Account</p>
          <h1 className="t-h2 mt-2 text-ink">Hello, {user.name.split(' ')[0]}</h1>
          <p className="mt-1 text-sm text-muted">{user.email}</p>
        </div>
        <div className="flex gap-3">
          <LogoutButton onLogout={sync} />
        </div>
      </div>

      <h2 className="t-h3 mt-14 border-t border-line pt-10">Your orders</h2>
      {orders.length === 0 ? (
        <div className="card mt-5 p-10 text-center">
          <p className="font-display text-2xl">No orders yet</p>
          <Link href="/shop" className="btn mt-5">Start shopping</Link>
        </div>
      ) : (
        <ul className="mt-5 space-y-3">
          {orders.map((o) => (
            <li key={o.orderNo}>
              <Link href={`/order/${o.orderNo}?email=${encodeURIComponent(o.email)}`} className="card flex flex-wrap items-center gap-4 p-4 transition hover:border-pink">
                <div className="flex -space-x-4">
                  {o.items.slice(0, 3).map((it, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={i} src={it.image} alt="" className="h-16 w-13 object-cover ring-2 ring-paper" style={{ width: 52 }} />
                  ))}
                </div>
                <div className="flex-1">
                  <p className="font-medium">{o.orderNo}</p>
                  <p className="text-xs text-muted">{fmtDate(o.createdAt)} · {o.items.length} item{o.items.length > 1 ? 's' : ''}</p>
                </div>
                <span className="badge bg-sandal capitalize text-ink">{o.status}</span>
                <p className="font-display text-xl">{inr(o.total)}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <AccountContent />
    </Suspense>
  );
}
