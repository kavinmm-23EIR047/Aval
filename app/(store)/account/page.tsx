import Link from 'next/link';
import { getUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { fmtDate, inr } from '@/lib/format';
import { AuthForms, LogoutButton } from '@/components/store/AuthForms';
import { Figure } from '@/components/illustrations/Figures';


export const metadata = { title: 'My account' };

export default async function AccountPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const user = await getUser();
  const { next } = await searchParams;

  if (!user) {
    return (
      <div className="container-x grid max-w-5xl items-center gap-10 py-14 md:grid-cols-2">
        <div className="relative hidden px-6 pt-6 md:block">
          <div className="arch aspect-[10/13] overflow-hidden"><Figure look="kurta" className="h-full w-full" /></div>
        </div>
        <AuthForms next={next && next.startsWith('/') && !next.startsWith('//') ? next : '/account'} />
      </div>
    );
  }

  const orders = await prisma.order.findMany({ where: { userId: user.id }, orderBy: { createdAt: 'desc' } });
  return (
    <div className="container-x max-w-4xl py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="t-kicker">Vanakkam</p>
          <h1 className="t-h2 mt-2 text-green">Hello, {user.name.split(' ')[0]}</h1>
          <p className="mt-1 text-sm text-muted">{user.email}</p>
        </div>
        <div className="flex gap-3">
          {user.role === 'admin' && <Link href="/admin" className="btn btn-gold">Admin panel</Link>}
          <LogoutButton />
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
          {orders.map((o) => {
            const items = JSON.parse(o.items) as { image: string }[];
            return (
              <li key={o.id}>
                <Link href={`/order/${o.orderNo}`} className="card flex flex-wrap items-center gap-4 p-4 transition hover:border-pink">
                  <div className="flex -space-x-4">
                    {items.slice(0, 3).map((it, i) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={i} src={it.image} alt="" className="h-16 w-13 object-cover ring-2 ring-paper" style={{ width: 52 }} />
                    ))}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{o.orderNo}</p>
                    <p className="text-xs text-muted">{fmtDate(o.createdAt)} · {items.length} item{items.length > 1 ? 's' : ''}</p>
                  </div>
                  <span className="badge bg-sandal capitalize text-ink">{o.status}</span>
                  <p className="font-display text-xl">{inr(o.total)}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
