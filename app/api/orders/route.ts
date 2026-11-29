import { prisma } from '@/lib/prisma';
import { getUser } from '@/lib/auth';
import { evaluateCoupon, getSettings, shippingFor } from '@/lib/store';
import { fail, int, ok, str } from '@/lib/api';

type CartLine = { productId: number; size?: string; qty: number };

export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  const s = await getSettings();
  const user = await getUser();

  const f = {
    name: str(b.name, 100), email: str(b.email, 200).toLowerCase(), phone: str(b.phone, 20),
    address: str(b.address, 500), city: str(b.city, 80), state: str(b.state, 80), pincode: str(b.pincode, 10),
    notes: str(b.notes, 500),
  };
  if (!f.name || !f.phone || !f.address || !f.city || !f.state || !f.pincode) return fail('Please fill in all delivery details.');
  if (!/^\S+@\S+\.\S+$/.test(f.email)) return fail('Please enter a valid email.');
  if (!/^\d{6}$/.test(f.pincode)) return fail('Please enter a valid 6-digit pincode.');

  const method = b.paymentMethod === 'online' ? 'online' : 'cod';
  if (method === 'cod' && s.cod_enabled !== '1') return fail('Cash on delivery is not available right now.');
  if (method === 'online' && s.online_enabled !== '1') return fail('Online payment is not available right now.');

  const lines: CartLine[] = Array.isArray(b.items) ? b.items.slice(0, 50) : [];
  if (!lines.length) return fail('Your bag is empty.');

  try {
    const order = await prisma.$transaction(async (tx) => {
      const items = [];
      let subtotal = 0;
      for (const l of lines) {
        const qty = Math.max(1, Math.min(10, int(l.qty, 1)));
        const p = await tx.product.findUnique({ where: { id: int(l.productId) } });
        if (!p || !p.active) throw new Error('An item in your bag is no longer available.');
        // atomic stock check + decrement
        const upd = await tx.product.updateMany({ where: { id: p.id, stock: { gte: qty } }, data: { stock: { decrement: qty } } });
        if (!upd.count) throw new Error(`Only ${p.stock} left of “${p.name}”. Please update your bag.`);
        const images = JSON.parse(p.images || '[]');
        items.push({ productId: p.id, name: p.name, slug: p.slug, image: images[0] || '', size: str(l.size, 20), price: p.price, qty });
        subtotal += p.price * qty;
      }

      let discount = 0, couponCode = '';
      if (b.coupon) {
        const c = await tx.coupon.findUnique({ where: { code: str(b.coupon, 40).toUpperCase() } });
        const r = evaluateCoupon(c, subtotal);
        if (r.error) throw new Error(r.error);
        // re-check the usage limit atomically so the last redemption can't be used twice
        const used = await tx.coupon.updateMany({
          where: { id: c!.id, ...(c!.usageLimit > 0 ? { usedCount: { lt: c!.usageLimit } } : {}) },
          data: { usedCount: { increment: 1 } },
        });
        if (!used.count) throw new Error('This coupon has reached its usage limit.');
        discount = r.discount; couponCode = c!.code;
      }

      const shipping = shippingFor(subtotal - discount, s);
      const orderNo = 'AV' + Date.now().toString(36).toUpperCase().slice(-6) + Math.floor(Math.random() * 90 + 10);
      return tx.order.create({
        data: {
          ...f, orderNo, userId: user?.id ?? null, items: JSON.stringify(items),
          subtotal, discount, couponCode, shipping, total: subtotal - discount + shipping,
          paymentMethod: method, paymentStatus: 'pending',
        },
      });
    });
    return ok({ orderNo: order.orderNo });
  } catch (e) {
    return fail(e instanceof Error ? e.message : 'Could not place your order.');
  }
}
