import type { MetadataRoute } from 'next';
import { absoluteUrl, getSiteUrl } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/shop',
          '/product/',
          '/about',
          '/privacy',
          '/terms',
          '/favicon.ico',
          '/favicon-48x48.png',
          '/favicon-96x96.png',
          '/icon-192.png',
          '/icon-512.png',
          '/apple-icon.png',
          '/manifest.webmanifest',
        ],
        disallow: [
          '/admin',
          '/admin/',
          '/api/',
          '/account',
          '/cart',
          '/checkout',
          '/order/',
          '/track',
          '/wishlist',
        ],
      },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
    host: getSiteUrl(),
  };
}
