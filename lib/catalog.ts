export type CategoryData = {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string;
  sortOrder: number;
  active: boolean;
};

export type ProductView = {
  id: number;
  name: string;
  slug: string;
  description: string;
  details: string;
  categoryId: number;
  price: number;
  comparePrice: number;
  stock: number;
  sizes: string[];
  colors: { name: string; hex: string }[];
  images: string[];
  tags: string;
  featured: boolean;
  isNew: boolean;
  active: boolean;
  createdAt: string;
  category: { name: string; slug: string } | null;
};

export type CouponData = {
  code: string;
  description: string;
  type: 'percent' | 'fixed';
  value: number;
  minOrder: number;
  maxDiscount: number;
};

export const STORE_SETTINGS = {
  store_name: 'Aval Boutique',
  tagline: 'the essence of her',
  announcement: 'Designer Kurtis, Maxis & Ethnic Sets  ·  Free shipping above ₹1,999',
  hero_title: 'Light, breezy and ever stylish',
  hero_subtitle: 'Designer kurtis, cotton sets, maxi dresses, and ethnic wear crafted in Tiruppur for everyday elegance.',
  story: 'Where tradition meets contemporary design. Based in the textile city of Tiruppur, we craft quality kurtis, maxi dresses, and ethnic wear that balance comfort, fit, and timeless style.',
  shipping_fee: '99',
  free_shipping_min: '1999',
  cod_enabled: '1',
  online_enabled: '1',
  contact_email: 'hello@avalboutique.in',
  contact_phone: '+91 96777 20767',
  address: 'Tiruppur, Tamil Nadu 641602',
  instagram: 'https://instagram.com/',
  whatsapp: '919677720767',
};

export const CATEGORIES: CategoryData[] = [
  { id: 1, name: 'Threefold Grace', slug: 'threefold-grace', description: 'Three-piece ethnic sets crafted in breathable cotton and zari.', image: '/images/catalog/cat-threefold-grace.jpeg', sortOrder: 0, active: true },
  { id: 2, name: 'Cool Set', slug: 'cool-set', description: 'Relaxed cotton co-ord sets for effortless daily wear.', image: '/images/catalog/cat-cool-set.jpeg', sortOrder: 1, active: true },
  { id: 3, name: 'Fashion Flow Fits', slug: 'fashion-flow-fits', description: 'Flowing maxi dresses designed for comfort and grace.', image: '/images/catalog/cat-fashion-flow-fits.jpeg', sortOrder: 2, active: true },
  { id: 4, name: 'Flowy Anarkali', slug: 'flowy-anarkali', description: 'Flared anarkali silhouettes for festive gatherings.', image: '/images/catalog/cat-flowy-anarkali.jpeg', sortOrder: 3, active: true },
  { id: 5, name: 'Kurti & Dupatta Kart', slug: 'kurti-dupatta-kart', description: 'Kalamkari and Ganga-Jamuna kurti sets with dupatta.', image: '/images/catalog/cat-kurti-dupatta-kart.jpeg', sortOrder: 4, active: true },
  { id: 6, name: 'Casual ALine', slug: 'casual-aline', description: 'Tailored everyday A-line kurtis in fresh prints.', image: '/images/catalog/cat-casual-aline.jpeg', sortOrder: 5, active: true },
  { id: 7, name: 'Kurti Kart', slug: 'kurti-kart', description: 'Classic straight and festive kurtis.', image: '/images/catalog/cat-kurti-kart.jpeg', sortOrder: 6, active: true },
  { id: 8, name: 'Short Top', slug: 'short-top', description: 'Easy-going printed and tie-front cotton tops.', image: '/images/catalog/cat-short-top.jpeg', sortOrder: 7, active: true },
  { id: 9, name: 'Festival Flair', slug: 'festival-flair', description: 'Statement occasion silhouettes.', image: '/images/catalog/cat-festival-flair.jpeg', sortOrder: 8, active: true },
];

type RawProduct = {
  id: number;
  name: string;
  slug: string;
  price: number;
  comparePrice: number;
  catSlug: string;
  sizes: string[];
  images: string[];
  featured?: boolean;
  isNew?: boolean;
};

const RAW_PRODUCTS: RawProduct[] = [
  { id: 6200, name: 'Ivory Meadow Royale Set', slug: 'ivory-meadow-royale-set', price: 1490, comparePrice: 1600, catSlug: 'threefold-grace', sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], images: ['/images/catalog/p-ivory-meadow-royale-set-1.webp', '/images/catalog/p-ivory-meadow-royale-set-2.webp'], featured: true, isNew: true },
  { id: 6186, name: 'Midnight Bloom Royale', slug: 'midnight-bloom-royale', price: 1490, comparePrice: 1600, catSlug: 'threefold-grace', sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'], images: ['/images/catalog/p-midnight-bloom-royale-1.webp', '/images/catalog/p-midnight-bloom-royale-2.webp'], featured: true, isNew: true },
  { id: 6163, name: 'Floral Blush Royale Set', slug: 'floral-blush-royale-set', price: 1490, comparePrice: 1600, catSlug: 'threefold-grace', sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'], images: ['/images/catalog/p-floral-blush-royale-set-1.webp', '/images/catalog/p-floral-blush-royale-set-2.webp'], featured: true, isNew: true },
  { id: 6149, name: 'Mystic Navy Bloom Set', slug: 'mystic-navy-bloom-set', price: 1490, comparePrice: 1600, catSlug: 'threefold-grace', sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'], images: ['/images/catalog/p-mystic-navy-bloom-set-1.webp', '/images/catalog/p-mystic-navy-bloom-set-2.webp'], isNew: true },
  { id: 4856, name: 'Antique Emerald Co-ord', slug: 'antique-emerald-co-ord', price: 1590, comparePrice: 1690, catSlug: 'cool-set', sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'], images: ['/images/catalog/p-antique-emerald-co-ord-1.jpeg', '/images/catalog/p-antique-emerald-co-ord-2.jpeg'], featured: true },
  { id: 4432, name: 'Vanilla Vine', slug: 'vanilla-vine', price: 1690, comparePrice: 1800, catSlug: 'cool-set', sizes: ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'], images: ['/images/catalog/p-vanilla-vine-1.jpeg', '/images/catalog/p-vanilla-vine-2.jpeg'], isNew: true },
  { id: 4420, name: 'Black Rose Charm', slug: 'black-rose-charm', price: 1690, comparePrice: 1800, catSlug: 'cool-set', sizes: ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'], images: ['/images/catalog/p-black-rose-charm-1.jpeg', '/images/catalog/p-black-rose-charm-2.jpeg'] },
  { id: 4404, name: 'Pastel Green Cotton Co-ord Set', slug: 'pastal-green-cotton-co-ord-set', price: 1590, comparePrice: 1700, catSlug: 'cool-set', sizes: ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'], images: ['/images/catalog/p-pastal-green-cotton-co-ord-set-1.jpeg', '/images/catalog/p-pastal-green-cotton-co-ord-set-2.jpeg'] },
  { id: 5196, name: 'Greeny Anarkali', slug: 'greeny-anarkali', price: 2890, comparePrice: 2990, catSlug: 'flowy-anarkali', sizes: ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'], images: ['/images/catalog/p-greeny-anarkali-1.jpeg', '/images/catalog/p-greeny-anarkali-2.jpeg'], featured: true },
  { id: 5184, name: 'Cocoa Anarkali', slug: 'cocoa-anarkali', price: 2890, comparePrice: 2990, catSlug: 'flowy-anarkali', sizes: ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'], images: ['/images/catalog/p-cocoa-anarkali-1.jpeg', '/images/catalog/p-cocoa-anarkali-2.jpeg'] },
  { id: 5157, name: 'Neelam Anarkali', slug: 'neelam-anarkali', price: 2890, comparePrice: 2990, catSlug: 'flowy-anarkali', sizes: ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'], images: ['/images/catalog/p-neelam-anarkali-1.jpeg', '/images/catalog/p-neelam-anarkali-2.jpeg'], isNew: true },
  { id: 5143, name: 'Kaarmugil Anarkali', slug: 'kaarmugil-anarkali', price: 2890, comparePrice: 2990, catSlug: 'flowy-anarkali', sizes: ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'], images: ['/images/catalog/p-kaarmugil-anarkali-1.jpeg', '/images/catalog/p-kaarmugil-anarkali-2.jpeg'] },
  { id: 5555, name: 'Peach Royale Kalamkari Set', slug: 'peach-royale-kalamkari-set', price: 1490, comparePrice: 1600, catSlug: 'kurti-dupatta-kart', sizes: ['XS', 'S', 'M', 'L', 'XL'], images: ['/images/catalog/p-peach-royale-kalamkari-set-1.jpeg', '/images/catalog/p-peach-royale-kalamkari-set-2.jpeg'], featured: true },
  { id: 5543, name: 'Coffee Royale Kalamkari Set', slug: 'coffee-royale-kalamkari-set', price: 1490, comparePrice: 1600, catSlug: 'kurti-dupatta-kart', sizes: ['XS', 'S', 'M', 'L', 'XL'], images: ['/images/catalog/p-coffee-royale-kalamkari-set-1.jpeg', '/images/catalog/p-coffee-royale-kalamkari-set-2.jpeg'] },
  { id: 5458, name: 'Maroon & Pink Ganga Yamuna Set', slug: 'meroonpink-ganga-yamuna-set', price: 1390, comparePrice: 1500, catSlug: 'kurti-dupatta-kart', sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'], images: ['/images/catalog/p-meroonpink-ganga-yamuna-set-1.jpeg', '/images/catalog/p-meroonpink-ganga-yamuna-set-2.jpeg'], isNew: true },
  { id: 5445, name: 'Pink & Iceblue Ganga Yamuna Set', slug: 'pinkiceblue-ganga-yamuna-set', price: 1390, comparePrice: 1500, catSlug: 'kurti-dupatta-kart', sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'], images: ['/images/catalog/p-pinkiceblue-ganga-yamuna-set-1.jpeg', '/images/catalog/p-pinkiceblue-ganga-yamuna-set-2.jpeg'] },
  { id: 5600, name: 'Peach Floral Maxi', slug: 'peach-floral-maxi', price: 990, comparePrice: 1200, catSlug: 'fashion-flow-fits', sizes: ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'], images: ['/images/catalog/p-peach-floral-maxi-1.jpeg', '/images/catalog/p-peach-floral-maxi-2.jpeg'], featured: true, isNew: true },
  { id: 5585, name: 'Orange Floral Maxi', slug: 'orange-floral-maxi', price: 990, comparePrice: 1200, catSlug: 'fashion-flow-fits', sizes: ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'], images: ['/images/catalog/p-orange-floral-maxi-1.jpeg', '/images/catalog/p-orange-floral-maxi-2.jpeg'] },
  { id: 4210, name: 'Garden Breeze', slug: 'garden-breeze', price: 1390, comparePrice: 1500, catSlug: 'fashion-flow-fits', sizes: ['S', 'M', 'XL', 'XXL'], images: ['/images/catalog/p-garden-breeze-1.jpeg', '/images/catalog/p-garden-breeze-2.jpeg'] },
  { id: 4198, name: 'Butter Bloom Dress', slug: 'butter-bloom-dress', price: 1490, comparePrice: 1600, catSlug: 'fashion-flow-fits', sizes: ['S', 'M', 'L', 'XL'], images: ['/images/catalog/p-butter-bloom-dress-1.jpeg', '/images/catalog/p-butter-bloom-dress-2.jpeg'] },
  { id: 4526, name: 'Brown Printed A-Line', slug: 'brown-printed-aline', price: 690, comparePrice: 999, catSlug: 'casual-aline', sizes: ['XXS', 'XS', 'S', 'M', 'L', 'XL'], images: ['/images/catalog/p-brown-printed-aline-1.jpeg', '/images/catalog/p-brown-printed-aline-2.jpeg'], featured: true },
  { id: 4514, name: 'Black Printed A-Line', slug: 'black-printed-aline', price: 690, comparePrice: 999, catSlug: 'casual-aline', sizes: ['XXS', 'XS', 'S', 'M', 'L', 'XL'], images: ['/images/catalog/p-black-printed-aline-1.jpeg', '/images/catalog/p-black-printed-aline-2.jpeg'] },
  { id: 3471, name: 'Spice Spark A-Line', slug: 'spice-spark-aline', price: 1390, comparePrice: 1500, catSlug: 'casual-aline', sizes: ['S', 'M', 'L'], images: ['/images/catalog/p-spice-spark-aline-1.jpeg', '/images/catalog/p-spice-spark-aline-2.jpeg'] },
  { id: 3456, name: 'Petaled Pride', slug: 'petaled-pride', price: 1190, comparePrice: 1300, catSlug: 'casual-aline', sizes: ['XS', 'S', 'M', 'L'], images: ['/images/catalog/p-petaled-pride-1.jpeg', '/images/catalog/p-petaled-pride-2.jpeg'] },
  { id: 3888, name: 'Rosepink Elegance', slug: 'rosepink-elegance', price: 1190, comparePrice: 1300, catSlug: 'kurti-kart', sizes: ['XS', 'S', 'M'], images: ['/images/catalog/p-rosepink-elegance-1.jpeg', '/images/catalog/p-rosepink-elegance-2.jpeg'] },
  { id: 3504, name: 'Red Royale', slug: 'red-royale', price: 1190, comparePrice: 1300, catSlug: 'kurti-kart', sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], images: ['/images/catalog/p-red-royale-1.jpeg', '/images/catalog/p-red-royale-2.jpeg'] },
  { id: 3412, name: 'Aqua Elegance', slug: 'aqua-elegance', price: 1190, comparePrice: 1300, catSlug: 'kurti-kart', sizes: ['XS', 'S', 'M', 'L'], images: ['/images/catalog/p-aqua-elegance-1.jpeg', '/images/catalog/p-aqua-elegance-2.jpeg'] },
  { id: 3366, name: 'Rainbow Ripple Shirt', slug: 'rainbow-ripple-shirt', price: 650, comparePrice: 750, catSlug: 'short-top', sizes: ['XS', 'S', 'M', 'L', 'XL'], images: ['/images/catalog/p-rainbow-ripple-shirt-1.jpeg', '/images/catalog/p-rainbow-ripple-shirt-2.jpeg'] },
  { id: 3348, name: 'Tie-Front Twist', slug: 'tie-front-twist', price: 650, comparePrice: 750, catSlug: 'short-top', sizes: ['XS', 'S', 'M', 'L', 'XL'], images: ['/images/catalog/p-tie-front-twist-1.jpeg', '/images/catalog/p-tie-front-twist-2.jpeg'] },
  { id: 3292, name: 'Berry Bliss Top', slug: 'berry-bliss-top', price: 650, comparePrice: 750, catSlug: 'short-top', sizes: ['XS', 'S', 'M', 'L', 'XL'], images: ['/images/catalog/p-berry-bliss-top-1.jpeg', '/images/catalog/p-berry-bliss-top-2.jpeg'] },
  { id: 3278, name: 'Floral Tie', slug: 'floral-tie', price: 650, comparePrice: 750, catSlug: 'short-top', sizes: ['XS', 'S', 'M', 'L', 'XL'], images: ['/images/catalog/p-floral-tie-1.jpeg', '/images/catalog/p-floral-tie-2.jpeg'] },
  { id: 2879, name: 'Aqua Lotus Glow', slug: 'aqua-lotus-glow', price: 2499, comparePrice: 2800, catSlug: 'festival-flair', sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], images: ['/images/catalog/p-aqua-lotus-glow-1.jpeg', '/images/catalog/p-aqua-lotus-glow-2.jpeg'], featured: true },
];

export const PRODUCTS: ProductView[] = RAW_PRODUCTS.map((p, i) => {
  const cat = CATEGORIES.find((c) => c.slug === p.catSlug)!;
  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    categoryId: cat.id,
    price: p.price,
    comparePrice: p.comparePrice,
    stock: 8 + ((i * 5) % 18),
    featured: !!p.featured,
    isNew: !!p.isNew,
    active: true,
    tags: `${cat.slug} ${cat.name.toLowerCase()}`,
    description: `${p.name} from our ${cat.name} collection. Crafted in breathable fabric for all-day comfort and effortless style.`,
    details: 'Fabric: Soft breathable cotton / festive blend\nFit: True to size\nCare: Gentle hand wash in cold water',
    sizes: p.sizes,
    colors: [],
    images: p.images,
    createdAt: new Date(Date.UTC(2026, 0, 1 + i)).toISOString(),
    category: { name: cat.name, slug: cat.slug },
  };
});

export const COUPONS: CouponData[] = [
  { code: 'AVAL10', description: '10% off your first order (max ₹500)', type: 'percent', value: 10, minOrder: 999, maxDiscount: 500 },
  { code: 'FESTIVE500', description: '₹500 off on orders above ₹4,999', type: 'fixed', value: 500, minOrder: 4999, maxDiscount: 0 },
];

export function evaluateCouponClient(codeInput: string, subtotal: number): { coupon?: CouponData & { discount: number }; error?: string } {
  const code = codeInput.trim().toUpperCase();
  const c = COUPONS.find((x) => x.code === code);
  if (!c) return { error: 'This coupon code is not valid.' };
  if (subtotal < c.minOrder) {
    return { error: `Add ₹${(c.minOrder - subtotal).toLocaleString('en-IN')} more to use this coupon.` };
  }
  let discount = c.type === 'percent' ? Math.round((subtotal * c.value) / 100) : c.value;
  if (c.type === 'percent' && c.maxDiscount > 0) discount = Math.min(discount, c.maxDiscount);
  return { coupon: { ...c, discount: Math.min(discount, subtotal) } };
}
