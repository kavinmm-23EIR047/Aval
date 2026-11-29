import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { getSettings, toView } from '@/lib/store';
import { ProductDetail } from '@/components/store/ProductDetail';
import { ProductCard } from '@/components/store/ProductCard';


type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P) {
  const p = await prisma.product.findUnique({ where: { slug: (await params).slug } });
  return { title: p?.name || 'Product', description: p?.description.slice(0, 150) };
}

export default async function ProductPage({ params }: P) {
  const { slug } = await params;
  const raw = await prisma.product.findUnique({ where: { slug }, include: { category: true } });
  if (!raw || !raw.active) notFound();
  const [s, related] = await Promise.all([
    getSettings(),
    prisma.product.findMany({
      where: { active: true, id: { not: raw.id }, ...(raw.categoryId ? { categoryId: raw.categoryId } : {}) },
      include: { category: true }, take: 4, orderBy: { featured: 'desc' },
    }),
  ]);
  const p = toView(raw);

  return (
    <>
      <nav className="container-x pt-8 text-[13px] text-muted" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-ink">Home</Link> <span className="mx-1.5">/</span>
        <Link href="/shop" className="hover:text-ink">Shop</Link>
        {p.category && <> <span className="mx-1.5">/</span><Link href={`/shop?category=${p.category.slug}`} className="hover:text-ink">{p.category.name}</Link></>}
      </nav>
      <ProductDetail p={p} freeShippingMin={Number(s.free_shipping_min || 0)} whatsapp={s.whatsapp} />

      {related.length > 0 && (
        <section className="container-x pt-24">
          <h2 className="t-h2 mb-10 border-t border-line pt-14 text-green">You may also like</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-7 lg:grid-cols-4">
            {related.map((r, i) => <ProductCard key={r.id} p={toView(r)} index={i} />)}
          </div>
        </section>
      )}
    </>
  );
}
