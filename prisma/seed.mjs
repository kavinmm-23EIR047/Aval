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
  instagram_reel: "https://www.instagram.com/reel/DcEDkodSHmB/",
  map_query: "11.0529709,77.0146085",
  maps_url: "https://maps.app.goo.gl/T4HPpyDnEzj9pWhY7",
  google_write_review_url: "https://maps.app.goo.gl/T4HPpyDnEzj9pWhY7",
  google_reviews_url: "https://maps.app.goo.gl/T4HPpyDnEzj9pWhY7",
  google_rating_breakdown: "27,5,0,0,0",
  google_review_count: "32",
  google_rating: "4.8",
  gstin: '33ADTPI0344K1ZH',
  reviews: "ibrahim wahab | Google review | This boutique is an absolute gem. Visited this place to get something unique for my wife. Every piece feels carefully hand-selected and unique. The quality is exceptional for the price.\nIndhira Prabhakaran | Local Guide | Nice range of choices! Good collection at affordable prices.\nraji lakshmi | Google review | Hi Iniyaa, the collection you have is so beautiful, very affordable and trendy too.\nNethra Kannan | Google review | A beautiful little store with thoughtfully curated collections, definitely one to visit.\nGayathri Srinivasan | Google review | Lovely collections of office wear and college wear outfits at reasonable price. Don’t miss her essence!\nRajshree Sundararajan | Local Guide | Such an elegant space presenting carefully chosen collections for women. A must visit boutique!\nMithra J. S | Google review | Amazing collections of salwars and sarees. I highly recommend to everyone.\ngeetu geetu | Local Guide | Very nice n unique collections and comfort clothings and color choices are wow 😊\nKousalya Devi Kousalya | Google review | Quality and collections are good. Price is also reasonable.\nDeethya Krishnaraj | Google review | This shop is honestly underrated, there is great collection. They have really nice designs too.",
  contact_phone_2: "96001 37205",
  store_name: "Aval Boutiques",
  tagline: 'the essence of her',
  hero_line_1: "Have you seen the new sarees collection?",
  hero_line_2: "Yes! The cotton kurtis are so soft.",
  hero_line_3: "I found my favourite salwar set here.",
  hero_line_4: "And the linen co-ords! Let’s visit Vilankuruchi Road.",
  announcement: "Visit us on Vilankuruchi Road, Coimbatore      WhatsApp 95666 61191      Follow @avalboutiques",
  hero_title: 'Silk, jasmine and the quiet confidence of her',
  hero_subtitle: "Kurtis, co-ords, salwar sets, sarees, salwar fabrics and night wear, picked by hand in Coimbatore.",
  story: [
    'Fashion for Every Body. Every Mood. Every Moment.',
    'At Aval, we believe fashion is for every woman, every body type and every version of her.',
    'Whether you love effortless everyday styles, elegant ethnic wear, bold statement looks or graceful occasion wear, Aval brings you thoughtfully curated collections that celebrate your individuality.',
    'From petite to plus size, from minimal to vibrant, from casual days to grand celebrations – we believe every woman deserves to find something that makes her feel comfortable, confident and beautiful. At Aval, beauty isn’t defined by a size, style isn’t limited to a trend, and we know that confidence looks different on every woman.',
    'So there’s something for every body, every mood and every moment.',
    'Shop. Celebrate. Save.',
    'Aval Boutique – The Essence of Her.',
  ].join('\n\n'),
  shipping_fee: '99',
  free_shipping_min: '1999',
  cod_enabled: '1',
  online_enabled: '1',
  contact_email: "avalcbe.26@gmail.com",
  support_email: "support@avalboutiques.com",
  contact_phone: "95666 61191",
  address: "No 2, Ramathal Layout, Vilankuruchi Road, Coimbatore 641035",
  instagram: "https://instagram.com/avalboutiques",
  instagram_reel_2: "https://www.instagram.com/reel/Df9cSIjSGuo/",
  whatsapp: "919566661191",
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
    { name: 'Kurtis', slug: 'kurtis', image: '/assets/illustrations/collection-kurtis.jpg', d: 'Breathable cottons, chanderi blends and block-printed kurtis. Easy silhouettes made for all day comfort.' },
    { name: 'Co-ords', slug: 'co-ords', image: '/assets/illustrations/collection-co-ords.jpg', d: 'Effortless matching tops and trousers in soft linen and pure cotton. Clean cuts and earthy prints made for work, travel and relaxed outings.' },
    { name: 'Salwar Sets', slug: 'salwar-sets', image: '/assets/illustrations/collection-salwar-sets.jpg', d: 'Ready-to-wear stitched kurta sets paired with matching bottoms and flowing dupattas. Graceful everyday comfort to festive family gatherings.' },
    { name: 'Sarees', slug: 'sarees', image: '/assets/illustrations/collection-sarees.jpg', d: 'Statement sarees for every occasion, rich textures for every celebration and effortless cottons for every day.' },
    { name: 'Salwar Fabrics', slug: 'salwar-fabrics', image: '/assets/illustrations/collection-salwar-fabrics.jpg', d: 'Unstitched three-piece dress materials in handloom cotton, silk blends and subtle embroidery — ready to be tailored to your exact fit.' },
    { name: 'Night Wear', slug: 'night-wear', image: '/assets/illustrations/collection-night-wear.jpg', d: 'Feather-soft pure cotton night suits, lounge sets and breathable sleepwear. Gentle on skin for quiet nights and slow mornings.' },
  ];
  const catId = {};
  for (const [i, c] of cats.entries()) {
    const row = await prisma.category.create({ data: { name: c.name, slug: c.slug, description: c.d, image: c.image, sortOrder: i } });
    catId[c.slug] = row.id;
  }

  const P = (name, cat, type, price, compare, base, accent, motif, motifColor, bg, o = {}) => ({ name, cat, type, price, compare, base, accent, motif, motifColor, bg, ...o });
  const products = [
    P('Mallige Cotton Kurti', 'kurtis', 'kurta', 1290, 1690, '#F2EBDD', '#D46BAE', 'butta', '#D46BAE', '#F8E6EF', { featured: true, isNew: true }),
    P('Periwinkle Block-Print Kurti', 'kurtis', 'kurta', 1490, 0, '#D46BAE', '#E6B656', 'butta', '#FFFFFF', '#FBEFF5', { featured: true }),
    P('Thulasi Leaf Print Kurti', 'kurtis', 'kurta', 1350, 0, '#5E7F55', '#F2D08A', 'leaves', '#DDE9CF', '#E8F0E1', { isNew: true }),
    P('Sage Linen Co-ord Set', 'co-ords', 'coord', 2690, 3190, '#9DB596', '#FFFFFF', 'stripes', '#FFFFFF', '#E7F0E3', { featured: true }),
    P('Terracotta Printed Co-ord', 'co-ords', 'coord', 2490, 0, '#C46A45', '#F2D08A', 'leaves', '#F2D08A', '#F8E4DA', { isNew: true }),
    P('Mustard Botanical Co-ord', 'co-ords', 'coord', 2590, 2990, '#5E9E9A', '#E6B656', 'butta', '#F2D08A', '#DFF0EE'),
    P('Sevvanthi Festive Salwar Set', 'salwar-sets', 'salwar', 3290, 3990, '#6B2D5C', '#E6B656', 'butta', '#FFF6DC', '#EFE7F2', { featured: true, alt: '#F5DDD6' }),
    P('Kaveri Cotton Salwar Set', 'salwar-sets', 'salwar', 2390, 0, '#4A7A8C', '#E6B656', 'stripes', '#FFFFFF', '#E1EEF2', { isNew: true, alt: '#FAF0DC' }),
    P('Marigold Chanderi Salwar Set', 'salwar-sets', 'salwar', 3690, 4290, '#E6B656', '#C2407F', 'dots', '#FFF8E8', '#FBF0D8', { alt: '#F7E1EA' }),
    P('Silk Saree Rani Pink', 'sarees', 'saree', 8990, 10990, '#C2407F', '#E6B656', 'butta', '#F5C76A', '#F9E3EC', { featured: true, alt: '#A92F69' }),
    P('Chettinad Checks Cotton Saree', 'sarees', 'saree', 2490, 2990, '#E8A33D', '#3F5B3A', 'checks', '#7B3E2A', '#FBF0D8', { alt: '#C7801E' }),
    P('Vaanam Organza Saree', 'sarees', 'saree', 4290, 0, '#9FB8D9', '#E6B656', 'dots', '#FFFFFF', '#E7EEF7', { isNew: true, featured: true, alt: '#7E9CC4' }),
    P('Coimbatore Handloom Salwar Fabric', 'salwar-fabrics', 'fabric', 1890, 2290, '#B3263A', '#E6B656', 'checks', '#F5C76A', '#F6ECD8', { featured: true }),
    P('Kalamkari Cotton Dress Material', 'salwar-fabrics', 'fabric', 1690, 0, '#3F6B4E', '#E6B656', 'leaves', '#DDE9CF', '#E4EEDF', { isNew: true }),
    P('Chanderi Zari Unstitched Set', 'salwar-fabrics', 'fabric', 2490, 2890, '#D46BAE', '#E6B656', 'butta', '#FFFFFF', '#F8E6EF'),
    P('Rose Botanical Cotton Night Suit', 'night-wear', 'nightwear', 1190, 1490, '#E59BB0', '#FFFFFF', 'leaves', '#FFFFFF', '#F7E8EC', { featured: true, isNew: true }),
    P('Jasmine Mulmul Lounge Set', 'night-wear', 'nightwear', 1290, 0, '#8FAEC4', '#FFFFFF', 'dots', '#FFFFFF', '#E8F0F6'),
    P('Sandalwood Striped Night Wear', 'night-wear', 'nightwear', 1090, 1350, '#C9A87C', '#FFFFFF', 'stripes', '#FFFFFF', '#F5ECE0'),
  ];
  const apparel = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  for (const [i, p] of products.entries()) {
    const slug = p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const art = { type: p.type, base: p.base, accent: p.accent, motif: p.motif, motifColor: p.motifColor, bg: p.bg, alt: p.alt };
    const images = [write(`p${i + 1}-a.svg`, garmentSVG(art)), write(`p${i + 1}-b.svg`, swatchSVG(art))];
    const isSaree = p.cat === 'sarees';
    const isFabric = p.cat === 'salwar-fabrics';
    await prisma.product.create({
      data: {
        name: p.name, slug, categoryId: catId[p.cat], price: p.price, comparePrice: p.compare,
        stock: 6 + ((i * 7) % 25), featured: !!p.featured, isNew: !!p.isNew, tags: p.cat,
        description: `A ${p.name.toLowerCase()} crafted for the woman who carries tradition lightly and wears it beautifully. Soft on skin, rich in detail, and made to be loved for years.`,
        details: isSaree
          ? 'Length: 5.5 m + 0.8 m blouse piece\nFabric: Pure blend\nCare: Dry clean recommended'
          : isFabric
            ? 'Length: 2.5 m top + 2.5 m bottom + 2.25 m dupatta\nFabric: Unstitched cotton / silk blend\nCare: Gentle hand wash in cold water'
            : 'Fabric: Premium cotton / silk blend\nFit: Relaxed, true to size\nCare: Gentle hand wash in cold water',
        sizes: JSON.stringify(isSaree || isFabric ? ['Free Size'] : apparel),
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
  console.log('Seeded 6 categories, 18 products and 3 coupons.');
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
