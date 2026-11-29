import Link from 'next/link';
import type { Prisma } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { like } from '@/lib/search';
import { fmtDate, inr, ORDER_STATUSES } from '@/lib/format';
import { StatusBadge } from '@/components/admin/ui';

export default async function OrdersAdmin({ searchParams }: { searchParams: Promise<{ status?: string; q?: string }> }) {
  const sp = await searchParams;
  const where: Prisma.OrderWhereInput = {};
  if (sp.status) where.status = sp.status;
  if (sp.q) where.OR = [{ orderNo: { contains: sp.q.toUpperCase() } }, { name: like(sp.q) }, { email: { contains: sp.q.toLowerCase() } }, { phone: { contains: sp.q } }];
  const [orders, groups] = await Promise.all([
    prisma.order.findMany({ where, orderBy: { createdAt: 'desc' }, take: 200 }),
    prisma.order.groupBy({ by: ['status'], _count: true }),
  ]);
  const count = (s: string) => groups.find((g) => g.status === s)?._count ?? 0;
  const all = groups.reduce((s, g) => s + g._count, 0);

  return (
    <div className="mx-auto max-w-6xl">
      <p className="eyebrow">Sales</p>
      <h1 className="mt-1 text-5xl text-leaf">Orders</h1>

      <div className="mt-8 flex flex-wrap gap-2">
        <Link href="/admin/orders" className="chip" data-active={!sp.status}>All <span className="opacity-60">{all}</span></Link>
        {ORDER_STATUSES.map((s) => (
          <Link key={s} href={`/admin/orders?status=${s}`} className="chip capitalize" data-active={sp.status === s}>{s} <span className="opacity-60">{count(s)}</span></Link>
        ))}
      </div>
      <form className="mt-4 flex gap-2">
        {sp.status && <input type="hidden" name="status" value={sp.status} />}
        <input name="q" defaultValue={sp.q} className="input max-w-sm !py-2.5" placeholder="Search order no, name, email, phone…" aria-label="Search orders" />
        <button className="btn btn-ghost !py-2.5">Search</button>
      </form>

      <div className="card mt-5 overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="bg-cream-2/60 text-left text-xs uppercase tracking-wider text-muted">
            <tr><th className="px-5 py-3">Order</th><th>Customer</th><th>Date</th><th>Items</th><th>Payment</th><th>Status</th><th className="px-5 text-right">Total</th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {orders.map((o) => (
              <tr key={o.id} className="hover:bg-cream-2/40">
                <td className="px-5 py-3"><Link href={`/admin/orders/${o.id}`} className="font-medium hover:text-pink-deep">{o.orderNo}</Link></td>
                <td><p>{o.name}</p><p className="text-xs text-muted">{o.city}</p></td>
                <td className="text-muted">{fmtDate(o.createdAt)}</td>
                <td>{(JSON.parse(o.items) as unknown[]).length}</td>
                <td><span className="text-xs uppercase text-muted">{o.paymentMethod}</span> <StatusBadge status={o.paymentStatus} /></td>
                <td><StatusBadge status={o.status} /></td>
                <td className="px-5 text-right tabular-nums">{inr(o.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {orders.length === 0 && <p className="p-10 text-center text-muted">No orders found.</p>}
      </div>
    </div>
  );
}
