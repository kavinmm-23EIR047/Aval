import { prisma } from '@/lib/prisma';
import { ok } from '@/lib/api';
import { like } from '@/lib/search';

export async function GET(req: Request) {
  const q = (new URL(req.url).searchParams.get('q') || '').trim().slice(0, 60);
  if (q.length < 2) return ok({ results: [] });
  const rows = await prisma.product.findMany({
    where: { active: true, OR: [{ name: like(q) }, { tags: like(q) }] },
    take: 6, select: { name: true, slug: true, price: true, images: true },
  });
  return ok({ results: rows.map((r) => ({ ...r, image: JSON.parse(r.images)[0] || '' })) });
}
