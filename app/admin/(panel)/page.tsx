import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { fmtDate, inr } from '@/lib/format';
import { SalesChart } from '@/components/admin/SalesChart';
import { StatusBadge } from '@/components/admin/ui';
import { Reveal } from '@/components/store/Reveal';

export default async function Dashboard() {
  const since = new Date(); since.setHours(0, 0, 0, 0); since.setDate(since.getDate() - 13);
  const [orders, recent, productCount, customerCount, lowStock, subs, statusGroups] = await Promise.all([
    prisma.order.findMany({ where: { status: { not: 'cancelled' } }, select: { total: true, createdAt: true } }),
    prisma.order.findMany({ orderBy: { createdAt: 'desc' }, take: 6 }),
    prisma.product.count({ where: { active: true } }),
    prisma.user.count({ where: { role: 'customer' } }),
    prisma.product.findMany({ where: { stock: { lte: 5 } }, orderBy: { stock: 'asc' }, take: 6 }),
    prisma.subscriber.count(),
    prisma.order.groupBy({ by: ['status'], _count: true }),
  ]);

  const revenue = orders.reduce((s, o) => s + o.total, 0);
  const pending = statusGroups.filter((g) => ['placed', 'confirmed', 'packed'].includes(g.status)).reduce((s, g) => s + g._count, 0);
  const days = Array.from({ length: 14 }).map((_, i) => {
    const d = new Date(since); d.setDate(d.getDate() + i);
    const key = d.toDateString();
    const dayOrders = orders.filter((o) => o.createdAt.toDateString() === key);
    return { label: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }), value: dayOrders.reduce((s, o) => s + o.total, 0), orders: dayOrders.length };
  });
  const last14 = days.reduce((s, d) => s + d.value, 0);

  const tiles = [
    { label: 'Total revenue', value: inr(revenue), sub: `${inr(last14)} in the last 14 days` },
    { label: 'Orders to fulfil', value: pending, sub: `${orders.length} orders all-time`, href: '/admin/orders?status=placed' },
    { label: 'Live products', value: productCount, sub: `${lowStock.length} running low`, href: '/admin/products' },
    { label: 'Customers', value: customerCount, sub: `${subs} newsletter subscribers`, href: '/admin/customers' },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <p className="eyebrow">Store at a glance</p>
      <h1 className="mt-1 text-5xl text-leaf">Dashboard</h1>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tiles.map((t, i) => (
          <Reveal key={t.label} delay={i * 0.06} y={16}>
            {(() => {
              const inner = (
                <div className="card h-full p-5 transition hover:border-pink">
                  <p className="text-sm text-muted">{t.label}</p>
                  <p className="mt-2 font-display text-4xl font-semibold tabular-nums">{t.value}</p>
                  <p className="mt-1 text-xs text-muted">{t.sub}</p>
                </div>
              );
              return t.href ? <Link href={t.href}>{inner}</Link> : inner;
            })()}
          </Reveal>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <div className="card p-6">
          <h2 className="text-2xl">Daily revenue · last 14 days</h2>
          <p className="mb-4 text-xs text-muted">Excludes cancelled orders</p>
          <SalesChart data={days} />
        </div>
        <div className="card p-6">
          <div className="mb-4 flex items-center justify-between"><h2 className="text-2xl">Low stock</h2><Link href="/admin/products" className="text-xs text-pink-deep">Manage →</Link></div>
          {lowStock.length === 0 ? <p className="text-sm text-muted">All products are well stocked.</p> : (
            <ul className="space-y-3">
              {lowStock.map((p) => (
                <li key={p.id}>
                  <Link href={`/admin/products/${p.id}`} className="flex items-center gap-3 rounded-xs p-1 hover:bg-cream-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={JSON.parse(p.images)[0]} alt="" className="h-12 w-10 rounded-xs object-cover" />
                    <span className="flex-1 text-sm">{p.name}</span>
                    <span className={`rounded-full px-2.5 py-1 text-xs ${p.stock === 0 ? 'bg-ink/10 text-ink' : 'bg-gold/20 text-gold-deep'}`}>{p.stock === 0 ? 'Out of stock' : `${p.stock} left`}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="card mt-6 overflow-hidden">
        <div className="flex items-center justify-between p-6 pb-3"><h2 className="text-2xl">Recent orders</h2><Link href="/admin/orders" className="text-xs text-pink-deep">All orders →</Link></div>
        {recent.length === 0 ? <p className="px-6 pb-6 text-sm text-muted">No orders yet — they’ll appear here as soon as customers check out.</p> : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-sm">
              <thead className="bg-cream-2/60 text-left text-xs uppercase tracking-wider text-muted">
                <tr><th className="px-6 py-3">Order</th><th>Customer</th><th>Date</th><th>Status</th><th className="px-6 text-right">Total</th></tr>
              </thead>
              <tbody className="divide-y divide-line">
                {recent.map((o) => (
                  <tr key={o.id} className="hover:bg-cream-2/40">
                    <td className="px-6 py-3"><Link href={`/admin/orders/${o.id}`} className="font-medium hover:text-pink-deep">{o.orderNo}</Link></td>
                    <td>{o.name}</td><td className="text-muted">{fmtDate(o.createdAt)}</td><td><StatusBadge status={o.status} /></td>
                    <td className="px-6 text-right tabular-nums">{inr(o.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
