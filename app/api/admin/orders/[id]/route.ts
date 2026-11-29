import { prisma } from '@/lib/prisma';
import { adminRoute, fail, ok, str } from '@/lib/api';
import { ORDER_STATUSES } from '@/lib/format';

type Ctx = { params: Promise<{ id: string }> };

export const PUT = adminRoute(async (req: Request, { params }: Ctx) => {
  const id = Number((await params).id);
  const b = await req.json();
  const order = await prisma.order.findUnique({ where: { id } });
  if (!order) return fail('Order not found', 404);

  const status = str(b.status, 20) || order.status;
  if (!(ORDER_STATUSES as readonly string[]).includes(status)) return fail('Unknown status');
  const paymentStatus = ['pending', 'paid', 'refunded'].includes(b.paymentStatus) ? b.paymentStatus : order.paymentStatus;

  await prisma.$transaction(async (tx) => {
    const items: { productId: number; qty: number }[] = JSON.parse(order.items);
    // put stock back when an order is cancelled, take it again if un-cancelled
    if (status === 'cancelled' && order.status !== 'cancelled') {
      for (const it of items) await tx.product.updateMany({ where: { id: it.productId }, data: { stock: { increment: it.qty } } });
    } else if (order.status === 'cancelled' && status !== 'cancelled') {
      for (const it of items) await tx.product.updateMany({ where: { id: it.productId }, data: { stock: { decrement: it.qty } } });
    }
    await tx.order.update({ where: { id }, data: { status, paymentStatus, notes: b.notes !== undefined ? str(b.notes, 1000) : order.notes } });
  });
  return ok();
});
