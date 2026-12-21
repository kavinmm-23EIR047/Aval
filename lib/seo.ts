export const SITE_NAME = 'Aval Boutiques';
export const SITE_TITLE = 'Aval Boutiques, Coimbatore — the essence of her';
export const SITE_DESCRIPTION =
  'Aval — from the Tamil word for “her”. Handpicked kurtis, co-ords, salwar sets, sarees, salwar fabrics and soft night wear in Coimbatore.';
export const SITE_OG_IMAGE = '/assets/og-image.jpg';
export const SITE_LOGO = '/assets/aval-logo.png';
export const SITE_ICON_512 = '/icon-512.png';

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
