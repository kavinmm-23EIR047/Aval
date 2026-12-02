import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { PrismaClient } from '@prisma/client';
import { garmentSVG, swatchSVG } from './garment-art.mjs';

const prisma = new PrismaClient();
const UPLOAD = path.join(process.cwd(), 'uploads', 'seed');
fs.mkdirSync(UPLOAD, { recursive: true });

const hash = (pw) => {
  const salt = crypto.randomBytes(16).toString('hex');
  return `${salt}:${crypto.scryptSync(pw, salt, 64).toString('hex')}`;
};
const write = (name, svg) => {
  fs.writeFileSync(path.join(UPLOAD, name), svg);
  return `/uploads/seed/${name}`;
};

const SETTINGS = {
  store_name: 'Aval Boutique',
  tagline: 'the essence of her',
  hero_line_1: 'Have you seen the new Kanchi silks at Aval?',
  hero_line_2: 'Yes! And the cotton kurtas are so soft.',
  hero_line_3: 'I found my wedding lehenga here!',
  hero_line_4: 'Use AVAL10 and you get 10% off.',
  announcement: 'Free shipping above ₹1,999  ·  Use AVAL10 for 10% off your first order',
  hero_title: 'Silk, tradition and quiet confidence',
  hero_subtitle: 'Kanchipuram silks, everyday cotton kurtas, and festive silhouettes curated in Coimbatore.',
  story: 'Aval, derived from the Tamil word for ‘her’, celebrates quiet strength, grace, and individuality through timeless Indian silhouettes.',
  shipping_fee: '99',
  free_shipping_min: '1999',
  cod_enabled: '1',
  online_enabled: '1',
  contact_email: 'hello@avalboutique.in',
  contact_phone: '+91 98765 43210',
  address: 'Coimbatore, Tamil Nadu',
  instagram: 'https://instagram.com/',
  whatsapp: '919876543210',
};

async function main() {
  for (const [key, value] of Object.entries(SETTINGS)) {
    await prisma.setting.upsert({ where: { key }, update: {}, create: { key, value } });
  }

  if (!(await prisma.user.count({ where: { role: 'admin' } }))) {
    // a public deployment must not get the demo password
    const password = process.env.ADMIN_PASSWORD || (process.env.VERCEL ? '' : 'admin123');
    const email = (process.env.ADMIN_EMAIL || 'admin@aval.in').toLowerCase();
    if (password.length < 8) {
      console.warn('NO ADMIN CREATED: set ADMIN_PASSWORD (8+ characters) in the environment and redeploy.');
    } else {
      await prisma.user.create({ data: { name: 'Aval Admin', email, passwordHash: hash(password), role: 'admin' } });
      console.log(`Admin created → ${email}${process.env.ADMIN_PASSWORD ? '' : ' / admin123 (change it in Admin → Settings)'}`);
    }
  }

  if (await prisma.category.count()) { console.log('Catalogue already seeded — skipping.'); return; }

  const cats = [
    { name: 'Kurtas', slug: 'kurtas', type: 'kurta', base: '#D36CA9', bg: '#F9F6ED', d: 'Breathable cottons and soft silks.' },
    { name: 'Sarees', slug: 'sarees', type: 'saree', base: '#261C22', bg: '#F2EAD7', d: 'Kanchipuram, cotton, and organza.', alt: '#3A2A34' },
    { name: 'Lehengas', slug: 'lehengas', type: 'lehenga', base: '#A6427E', bg: '#F7E4EF', d: 'Festive and bridal silhouettes.' },
    { name: 'Anarkalis', slug: 'anarkalis', type: 'anarkali', base: '#E6B95C', bg: '#F9F6ED', d: 'Fluid flared silhouettes.' },
    { name: 'Dresses', slug: 'dresses', type: 'dress', base: '#D36CA9', bg: '#F7E4EF', d: 'Modern silhouettes with craft detail.' },
    { name: 'Co-ord Sets', slug: 'co-ord-sets', type: 'coord', base: '#9C7320', bg: '#F2EAD7', d: 'Effortless matching sets.' },
    { name: 'Dupattas', slug: 'dupattas', type: 'dupatta', base: '#E6B95C', bg: '#F9F6ED', d: 'Handblock and silk weaves.' },
  ];
  const catId = {};
  for (const [i, c] of cats.entries()) {
    const image = write(`cat-${c.slug}.svg`, garmentSVG({ type: c.type, base: c.base, bg: c.bg, alt: c.alt, accent: '#E6B95C' }));
    const row = await prisma.category.create({ data: { name: c.name, slug: c.slug, description: c.d, image, sortOrder: i } });
    catId[c.slug] = row.id;
  }

  const P = (name, cat, type, price, compare, base, accent, motif, motifColor, bg, o = {}) => ({ name, cat, type, price, compare, base, accent, motif, motifColor, bg, ...o });
  const products = [
    P('Mallige Cotton Kurta', 'kurtas', 'kurta', 1290, 1690, '#F2EAD7', '#D36CA9', 'butta', '#D36CA9', '#F9F6ED', { featured: true, isNew: true }),
    P('Periwinkle Block-Print Kurta', 'kurtas', 'kurta', 1490, 0, '#D36CA9', '#E6B95C', 'butta', '#F9F6ED', '#F7E4EF', { featured: true }),
    P('Kaveri Striped Straight Kurta', 'kurtas', 'kurta', 1190, 1490, '#261C22', '#E6B95C', 'stripes', '#F9F6ED', '#F2EAD7'),
    P('Thulasi Leaf Print Kurta', 'kurtas', 'kurta', 1350, 0, '#9C7320', '#E6B95C', 'leaves', '#F9F6ED', '#F9F6ED', { isNew: true }),
    P('Kanchi Silk Saree Rani Pink', 'sarees', 'saree', 8990, 10990, '#D36CA9', '#E6B95C', 'butta', '#F9F6ED', '#F7E4EF', { featured: true, alt: '#A6427E' }),
    P('Chettinad Checks Cotton Saree', 'sarees', 'saree', 2490, 2990, '#E6B95C', '#261C22', 'checks', '#A6427E', '#F9F6ED', { alt: '#9C7320' }),
    P('Vaanam Organza Saree', 'sarees', 'saree', 4290, 0, '#F2EAD7', '#D36CA9', 'dots', '#A6427E', '#F9F6ED', { isNew: true, featured: true, alt: '#E6B95C' }),
    P('Pavazham Bridal Lehenga', 'lehengas', 'lehenga', 18990, 22990, '#A6427E', '#E6B95C', 'butta', '#F9F6ED', '#F7E4EF', { featured: true }),
    P('Goldenrod Mirror-work Lehenga', 'lehengas', 'lehenga', 9490, 0, '#E6B95C', '#D36CA9', 'dots', '#F9F6ED', '#F9F6ED', { isNew: true }),
    P('Sevvanthi Flared Anarkali', 'anarkalis', 'anarkali', 3290, 3990, '#E6B95C', '#A6427E', 'butta', '#F9F6ED', '#F2EAD7', { featured: true }),
    P('Midnight Zari Anarkali', 'anarkalis', 'anarkali', 4590, 0, '#261C22', '#E6B95C', 'dots', '#E6B95C', '#F2EAD7'),
    P('Periwinkle Tiered Midi Dress', 'dresses', 'dress', 2190, 2590, '#D36CA9', '#F9F6ED', 'butta', '#F9F6ED', '#F7E4EF', { isNew: true, featured: true }),
    P('Rose Wrap Dress', 'dresses', 'dress', 1990, 0, '#A6427E', '#E6B95C', 'dots', '#F9F6ED', '#F7E4EF'),
    P('Vanilla Linen Co-ord Set', 'co-ord-sets', 'coord', 2690, 3190, '#F2EAD7', '#261C22', 'stripes', '#9C7320', '#F9F6ED', { featured: true }),
    P('Goldenrod Printed Co-ord', 'co-ord-sets', 'coord', 2490, 0, '#E6B95C', '#261C22', 'leaves', '#F9F6ED', '#F2EAD7', { isNew: true }),
    P('Bandhani Silk Dupatta', 'dupattas', 'dupatta', 1290, 1590, '#A6427E', '#E6B95C', 'dots', '#F9F6ED', '#F7E4EF'),
    P('Ajrakh Handblock Dupatta', 'dupattas', 'dupatta', 1490, 0, '#261C22', '#D36CA9', 'butta', '#E6B95C', '#F2EAD7', { featured: true }),
    P('Marigold Kota Dupatta', 'dupattas', 'dupatta', 990, 1290, '#E6B95C', '#D36CA9', 'checks', '#F9F6ED', '#F9F6ED', { isNew: true }),
  ];
  const apparel = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  for (const [i, p] of products.entries()) {
    const slug = p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const art = { type: p.type, base: p.base, accent: p.accent, motif: p.motif, motifColor: p.motifColor, bg: p.bg, alt: p.alt };
    const images = [write(`p${i + 1}-a.svg`, garmentSVG(art)), write(`p${i + 1}-b.svg`, swatchSVG(art))];
    const free = ['sarees', 'dupattas'].includes(p.cat);
    await prisma.product.create({
      data: {
        name: p.name, slug, categoryId: catId[p.cat], price: p.price, comparePrice: p.compare,
        stock: 6 + ((i * 7) % 25), featured: !!p.featured, isNew: !!p.isNew, tags: p.cat,
        description: `A ${p.name.toLowerCase()} crafted for the woman who carries tradition lightly and wears it beautifully. Soft on skin, rich in detail, and made to be loved for years.`,
        details: free ? 'Length: 5.5 m + 0.8 m blouse piece\nFabric: Pure blend\nCare: Dry clean recommended' : 'Fabric: Premium cotton / silk blend\nFit: Relaxed, true to size\nCare: Gentle hand wash in cold water',
        sizes: JSON.stringify(free ? ['Free Size'] : apparel),
        colors: JSON.stringify([{ name: 'As shown', hex: p.base }]),
        images: JSON.stringify(images),
      },
    });
  }

  await prisma.coupon.createMany({
    data: [
      { code: 'AVAL10', description: '10% off your first order (max ₹500)', type: 'percent', value: 10, minOrder: 999, maxDiscount: 500 },
      { code: 'FESTIVE500', description: '₹500 off on orders above ₹4,999', type: 'fixed', value: 500, minOrder: 4999, usageLimit: 100, expiresAt: new Date('2027-12-31') },
      { code: 'HER20', description: '20% off — limited edition', type: 'percent', value: 20, minOrder: 2999, maxDiscount: 1500, usageLimit: 50, expiresAt: new Date('2027-06-30') },
    ],
  });
  console.log('Seeded 7 categories, 18 products and 3 coupons.');
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
