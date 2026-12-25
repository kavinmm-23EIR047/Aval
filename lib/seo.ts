export const SITE_NAME = 'Aval Boutiques';
export const SITE_TITLE = 'Aval Boutiques, Coimbatore — Women’s Sarees, Kurtis, Salwar Sets & Co-ords';
export const SITE_DESCRIPTION =
  'Aval Boutiques on Vilankuruchi Road, Coimbatore (near Peelamedu & Saravanampatti). Discover curated sarees, cotton kurtis, salwar sets, co-ord sets, salwar fabrics & night wear for every body, mood and moment.';
export const SITE_OG_IMAGE = '/assets/og-image.jpg';
export const SITE_LOGO = '/assets/aval-logo.png';
export const SITE_ICON_512 = '/icon-512.png';

export const SITE_KEYWORDS = [
  'Aval Boutiques',
  'Aval Boutique Coimbatore',
  'best boutique in Coimbatore',
  'women boutique Coimbatore',
  'boutique in Vilankuruchi Road',
  'boutique near Peelamedu',
  'boutique near Saravanampatti',
  'boutique near Kalapatti',
  'boutique near Gandhipuram',
  'boutique near RS Puram',
  'boutique near Hopes College',
  'boutique near Singanallur',
  'boutique near Saibaba Colony',
  'sarees shop in Coimbatore',
  'cotton sarees Coimbatore',
  'designer sarees Coimbatore',
  'kurtis in Coimbatore',
  'cotton kurtis Coimbatore',
  'salwar sets Coimbatore',
  'co-ord sets Coimbatore',
  'salwar fabrics Coimbatore',
  'night wear for women Coimbatore',
  'plus size women boutique Coimbatore',
  'ethnic wear Coimbatore',
  'women clothing store Tamil Nadu',
];

export const LOCAL_AREAS_SERVED = [
  'Coimbatore',
  'Vilankuruchi',
  'Peelamedu',
  'Saravanampatti',
  'Kalapatti',
  'Gandhipuram',
  'RS Puram',
  'Race Course',
  'Singanallur',
  'Hopes College',
  'Saibaba Colony',
  'Ramanathapuram',
  'Tiruppur',
  'Pollachi',
  'Erode',
];

/**
 * Resolves the canonical public origin for metadataBase, canonical URLs, sitemap and robots.txt.
 * Set NEXT_PUBLIC_SITE_URL in production (e.g. https://avalboutiques.com).
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, '');

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) return `https://${vercelProd.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`;

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) return `https://${vercelUrl.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`;

  return 'https://avalboutiques.com';
}

export function absoluteUrl(path = '/'): string {
  const base = getSiteUrl();
  if (!path) return base;
  if (/^https?:\/\//i.test(path)) return path;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export const NOINDEX_ROBOTS = {
  index: false,
  follow: false,
  nocache: true,
  googleBot: {
    index: false,
    follow: false,
    noimageindex: true,
  },
} as const;
