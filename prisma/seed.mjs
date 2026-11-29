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
  announcement: 'Free shipping above ₹1,999  ✿  Use AVAL10 for 10% off your first order',
  hero_title: 'Silk, jasmine and the quiet confidence of her',
  hero_subtitle: 'Kanchipuram silks, everyday kurtas and festive lehengas, handpicked in Coimbatore for the woman who wears tradition her own way.',
  story: 'Aval Boutiques, derived from the Tamil word for ‘her’, is a celebration of femininity in its purest form. Rooted in cultural identity and expressed through contemporary design, the brand reflects strength, grace, and individuality. Inspired by organic forms and subtle elegance, Aval creates a visual language that is soft yet powerful — honoring every essence of ‘her’.',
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
    { name: 'Kurtas', slug: 'kurtas', type: 'kurta', base: '#D46BAE', bg: '#F8E6EF', d: 'Everyday elegance in breathable cottons and soft silks.' },
    { name: 'Sarees', slug: 'sarees', type: 'saree', base: '#3F6B4E', bg: '#E4EEDF', d: 'Six yards of heritage — Kanchipuram, cotton and organza.', alt: '#2F5540' },
    { name: 'Lehengas', slug: 'lehengas', type: 'lehenga', base: '#C9473F', bg: '#F7E1DA', d: 'Festive flare for weddings and celebrations.' },
    { name: 'Anarkalis', slug: 'anarkalis', type: 'anarkali', base: '#E6B656', bg: '#FBF0D8', d: 'Graceful silhouettes that twirl with you.' },
    { name: 'Dresses', slug: 'dresses', type: 'dress', base: '#7A6FB5', bg: '#E9E6F5', d: 'Fusion dresses with a soft, modern touch.' },
    { name: 'Co-ord Sets', slug: 'co-ord-sets', type: 'coord', base: '#5E9E9A', bg: '#DFF0EE', d: 'Matching sets, effortlessly put together.' },
    { name: 'Dupattas', slug: 'dupattas', type: 'dupatta', base: '#E28C5B', bg: '#FBE6D8', d: 'The finishing touch — handblock, bandhani and more.' },
  ];
  const catId = {};
  for (const [i, c] of cats.entries()) {
    const image = write(`cat-${c.slug}.svg`, garmentSVG({ type: c.type, base: c.base, bg: c.bg, alt: c.alt, accent: '#E6B656' }));
    const row = await prisma.category.create({ data: { name: c.name, slug: c.slug, description: c.d, image, sortOrder: i } });
    catId[c.slug] = row.id;
  }

  const P = (name, cat, type, price, compare, base, accent, motif, motifColor, bg, o = {}) => ({ name, cat, type, price, compare, base, accent, motif, motifColor, bg, ...o });
  const products = [
    P('Mallige Cotton Kurta', 'kurtas', 'kurta', 1290, 1690, '#F2EBDD', '#D46BAE', 'butta', '#D46BAE', '#F8E6EF', { featured: true, isNew: true }),
    P('Periwinkle Block-Print Kurta', 'kurtas', 'kurta', 1490, 0, '#D46BAE', '#E6B656', 'butta', '#FFFFFF', '#FBEFF5', { featured: true }),
    P('Kaveri Striped Straight Kurta', 'kurtas', 'kurta', 1190, 1490, '#4A7A8C', '#E6B656', 'stripes', '#FFFFFF', '#E1EEF2'),
    P('Thulasi Leaf Print Kurta', 'kurtas', 'kurta', 1350, 0, '#5E7F55', '#F2D08A', 'leaves', '#DDE9CF', '#E8F0E1', { isNew: true }),
    P('Kanchi Silk Saree Rani Pink', 'sarees', 'saree', 8990, 10990, '#C2407F', '#E6B656', 'butta', '#F5C76A', '#F9E3EC', { featured: true, alt: '#A92F69' }),
    P('Chettinad Checks Cotton Saree', 'sarees', 'saree', 2490, 2990, '#E8A33D', '#3F5B3A', 'checks', '#7B3E2A', '#FBF0D8', { alt: '#C7801E' }),
    P('Vaanam Organza Saree', 'sarees', 'saree', 4290, 0, '#9FB8D9', '#E6B656', 'dots', '#FFFFFF', '#E7EEF7', { isNew: true, featured: true, alt: '#7E9CC4' }),
    P('Pavazham Bridal Lehenga', 'lehengas', 'lehenga', 18990, 22990, '#B3263A', '#E6B656', 'butta', '#F5C76A', '#F7E1DA', { featured: true }),
    P('Mint Mirror-work Lehenga', 'lehengas', 'lehenga', 9490, 0, '#9FD3C0', '#D46BAE', 'dots', '#FFFFFF', '#E2F4EC', { isNew: true }),
    P('Sevvanthi Flared Anarkali', 'anarkalis', 'anarkali', 3290, 3990, '#E6B656', '#C2407F', 'butta', '#FFF6DC', '#FBF0D8', { featured: true }),
    P('Midnight Zari Anarkali', 'anarkalis', 'anarkali', 4590, 0, '#2E3557', '#E6B656', 'dots', '#E6B656', '#E4E6F0'),
    P('Lavender Tiered Midi Dress', 'dresses', 'dress', 2190, 2590, '#A89BD6', '#FFFFFF', 'butta', '#FFFFFF', '#EEEAF8', { isNew: true, featured: true }),
    P('Rose Wrap Dress', 'dresses', 'dress', 1990, 0, '#E58FA8', '#7A2F49', 'dots', '#FFFFFF', '#FBE7ED'),
    P('Sage Linen Co-ord Set', 'co-ord-sets', 'coord', 2690, 3190, '#9DB596', '#FFFFFF', 'stripes', '#FFFFFF', '#E7F0E3', { featured: true }),
    P('Terracotta Printed Co-ord', 'co-ord-sets', 'coord', 2490, 0, '#C46A45', '#F2D08A', 'leaves', '#F2D08A', '#F8E4DA', { isNew: true }),
    P('Bandhani Silk Dupatta', 'dupattas', 'dupatta', 1290, 1590, '#D9344F', '#E6B656', 'dots', '#FFFFFF', '#FADDE2'),
    P('Ajrakh Handblock Dupatta', 'dupattas', 'dupatta', 1490, 0, '#2F4F7A', '#C9473F', 'butta', '#F2D08A', '#E1E8F2', { featured: true }),
    P('Marigold Kota Dupatta', 'dupattas', 'dupatta', 990, 1290, '#F0A23B', '#C2407F', 'checks', '#FFFFFF', '#FCEBD2', { isNew: true }),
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
