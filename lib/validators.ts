import 'server-only';
import { bool, int, str } from './api';
import { slugify } from './format';

export function productData(b: Record<string, unknown>) {
  const name = str(b.name, 200);
  const arr = (v: unknown) => (Array.isArray(v) ? v : []);
  return {
    name,
    slug: slugify(str(b.slug, 200) || name),
    description: str(b.description, 5000),
    details: str(b.details, 3000),
    categoryId: b.categoryId ? int(b.categoryId) : null,
    price: Math.max(0, int(b.price)),
    comparePrice: Math.max(0, int(b.comparePrice)),
    stock: Math.max(0, int(b.stock)),
    sizes: JSON.stringify(arr(b.sizes).map((s) => str(s, 20)).filter(Boolean)),
    colors: JSON.stringify(arr(b.colors).map((c: any) => ({ name: str(c?.name, 40), hex: str(c?.hex, 9) })).filter((c) => c.name)),
    images: JSON.stringify(arr(b.images).map((s) => str(s, 500)).filter(Boolean)),
    tags: str(b.tags, 300),
    featured: bool(b.featured),
    isNew: bool(b.isNew),
    active: b.active === undefined ? true : bool(b.active),
  };
}

export function categoryData(b: Record<string, unknown>) {
  const name = str(b.name, 100);
  return {
    name,
    slug: slugify(str(b.slug, 100) || name),
    description: str(b.description, 1000),
    image: str(b.image, 500),
    sortOrder: int(b.sortOrder),
    active: b.active === undefined ? true : bool(b.active),
  };
}

export function couponData(b: Record<string, unknown>) {
  const exp = str(b.expiresAt, 30);
  return {
    code: str(b.code, 40).toUpperCase().replace(/\s+/g, ''),
    description: str(b.description, 300),
    type: b.type === 'fixed' ? 'fixed' : 'percent',
    value: Math.max(0, int(b.value)),
    minOrder: Math.max(0, int(b.minOrder)),
    maxDiscount: Math.max(0, int(b.maxDiscount)),
    usageLimit: Math.max(0, int(b.usageLimit)),
    expiresAt: exp ? new Date(exp + 'T23:59:59') : null,
    active: b.active === undefined ? true : bool(b.active),
  };
}
