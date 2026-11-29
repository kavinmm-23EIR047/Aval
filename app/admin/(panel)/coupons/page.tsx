import { prisma } from '@/lib/prisma';
import { CouponManager } from '@/components/admin/CouponManager';

export default async function CouponsAdmin() {
  const coupons = await prisma.coupon.findMany({ orderBy: { createdAt: 'desc' } });
  return (
    <div className="mx-auto max-w-6xl">
      <CouponManager coupons={coupons.map((c) => ({
        id: c.id, code: c.code, description: c.description, type: c.type === 'fixed' ? 'fixed' : 'percent', value: c.value,
        minOrder: c.minOrder, maxDiscount: c.maxDiscount, usageLimit: c.usageLimit, usedCount: c.usedCount,
        expiresAt: c.expiresAt ? c.expiresAt.toISOString().slice(0, 10) : '', active: c.active,
      }))} />
    </div>
  );
}
