import 'server-only';
import { cache } from 'react';
import type { Coupon, Product, Category } from '@prisma/client';
import { prisma } from './prisma';

export type Settings = Record<string, string>;

export const getSettings = cache(async (): Promise<Settings> => {
  const rows = await prisma.setting.findMany();
  return Object.fromEntries(rows.map((r) => [r.key, r.value]));
});

export type ProductView = Omit<Product, 'sizes' | 'colors' | 'images' | 'createdAt'> & {
  sizes: string[];
  colors: { name: string; hex: string }[];
  images: string[];
  createdAt: string;
  category?: { name: string; slug: string } | null;
};

const parse = <T,>(s: string, fallback: T): T => {
  try { return JSON.parse(s) as T; } catch { return fallback; }
};

export function toView(p: Product & { category?: Category | null }): ProductView {
  return {
    ...p,
    sizes: parse(p.sizes, []),
    colors: parse(p.colors, []),
    images: parse(p.images, []),
    createdAt: p.createdAt.toISOString(),
    category: p.category ? { name: p.category.name, slug: p.category.slug } : null,
  };
}

/** Returns discount in ₹ or an error message. */
export function evaluateCoupon(c: Coupon | null, subtotal: number): { discount: number; error?: string } {
  if (!c || !c.active) return { discount: 0, error: 'This coupon code is not valid.' };
  if (c.expiresAt && c.expiresAt.getTime() < Date.now()) return { discount: 0, error: 'This coupon has expired.' };
  if (c.usageLimit > 0 && c.usedCount >= c.usageLimit) return { discount: 0, error: 'This coupon has reached its usage limit.' };
  if (subtotal < c.minOrder) return { discount: 0, error: `Add ₹${(c.minOrder - subtotal).toLocaleString('en-IN')} more to use this coupon.` };
  let d = c.type === 'percent' ? Math.round((subtotal * c.value) / 100) : c.value;
  if (c.type === 'percent' && c.maxDiscount > 0) d = Math.min(d, c.maxDiscount);
  return { discount: Math.min(d, subtotal) };
}

export function shippingFor(subtotalAfterDiscount: number, s: Settings) {
  const fee = Number(s.shipping_fee || 0);
  const free = Number(s.free_shipping_min || 0);
  return free > 0 && subtotalAfterDiscount >= free ? 0 : fee;
}
