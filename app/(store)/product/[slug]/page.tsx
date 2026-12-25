import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { getSettings, toView } from '@/lib/store';
import { absoluteUrl, SITE_NAME, SITE_OG_IMAGE } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { ProductDetail } from '@/components/store/ProductDetail';
import { ProductCard } from '@/components/store/ProductCard';


type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const raw = await prisma.product.findUnique({ where: { slug }, include: { category: true } });
  if (!raw || !raw.active) {
    return { title: 'Product not found', robots: { index: false, follow: false } };
  }
  const p = toView(raw);
  const description = p.description.replace(/\s+/g, ' ').trim().slice(0, 160);
  const primaryImage = p.images[0] || SITE_OG_IMAGE;
  const url = `/product/${encodeURIComponent(p.slug)}`;

  return {
    title: p.name,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      url,
      title: `${p.name} · ${SITE_NAME}`,
      description,
      images: [{ url: primaryImage, alt: p.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${p.name} · ${SITE_NAME}`,
      description,
      images: [primaryImage],
    },
  };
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
  const productUrl = absoluteUrl(`/product/${encodeURIComponent(p.slug)}`);
  const productJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        name: p.name,
        description: p.description,
        image: p.images.length > 0 ? p.images.map((img) => absoluteUrl(img)) : [absoluteUrl(SITE_OG_IMAGE)],
        url: productUrl,
        sku: String(p.id),
        brand: {
          '@type': 'Brand',
          name: SITE_NAME,
        },
        ...(p.category ? { category: p.category.name } : {}),
        offers: {
          '@type': 'Offer',
          url: productUrl,
          priceCurrency: 'INR',
          price: p.price,
          availability: p.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
          itemCondition: 'https://schema.org/NewCondition',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'Shop', item: absoluteUrl('/shop') },
          ...(p.category
            ? [{ '@type': 'ListItem', position: 3, name: p.category.name, item: absoluteUrl(`/shop?category=${encodeURIComponent(p.category.slug)}`) }]
            : []),
          { '@type': 'ListItem', position: p.category ? 4 : 3, name: p.name, item: productUrl },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={productJsonLd} />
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
