import { prisma } from '@/lib/prisma';
import { fmtDate, inr } from '@/lib/format';

export default async function CustomersAdmin() {
  const [users, spend, subs] = await Promise.all([
    prisma.user.findMany({ where: { role: 'customer' }, orderBy: { createdAt: 'desc' }, include: { _count: { select: { orders: true } } } }),
    prisma.order.groupBy({ by: ['userId'], where: { status: { not: 'cancelled' }, userId: { not: null } }, _sum: { total: true } }),
    prisma.subscriber.findMany({ orderBy: { createdAt: 'desc' } }),
  ]);
  const spent = (id: number) => spend.find((s) => s.userId === id)?._sum.total ?? 0;

  return (
    <div className="mx-auto max-w-6xl">
      <p className="eyebrow">People</p>
      <h1 className="mt-1 text-5xl text-leaf">Customers</h1>

      <div className="card mt-8 overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-cream-2/60 text-left text-xs uppercase tracking-wider text-muted">
            <tr><th className="px-5 py-3">Name</th><th>Email</th><th>Phone</th><th>Joined</th><th>Orders</th><th className="px-5 text-right">Spent</th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-cream-2/40">
                <td className="px-5 py-3 font-medium">{u.name}</td>
                <td><a href={`mailto:${u.email}`} className="text-leaf hover:underline">{u.email}</a></td>
                <td className="text-muted">{u.phone || '—'}</td>
                <td className="text-muted">{fmtDate(u.createdAt)}</td>
                <td>{u._count.orders}</td>
                <td className="px-5 text-right tabular-nums">{inr(spent(u.id))}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {users.length === 0 && <p className="p-10 text-center text-muted">No registered customers yet. Guest checkouts appear under Orders.</p>}
      </div>

      <div className="mt-12 flex items-end justify-between">
        <h2 className="text-3xl">Newsletter subscribers <span className="text-muted">({subs.length})</span></h2>
        {subs.length > 0 && (
          <a download="aval-subscribers.csv" className="btn btn-ghost !py-2.5"
            href={`data:text/csv;charset=utf-8,${encodeURIComponent('email,subscribed\n' + subs.map((s) => `${s.email},${s.createdAt.toISOString()}`).join('\n'))}`}>
            Export CSV
          </a>
        )}
      </div>
      <div className="card mt-4 flex flex-wrap gap-2 p-5">
        {subs.map((s) => <span key={s.id} className="rounded-full bg-cream-2 px-3 py-1.5 text-sm">{s.email}</span>)}
        {subs.length === 0 && <p className="text-sm text-muted">No subscribers yet.</p>}
      </div>
    </div>
  );
}
