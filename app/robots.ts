import type { MetadataRoute } from 'next';
import { absoluteUrl, getSiteUrl } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/shop', '/product/', '/about', '/privacy', '/terms'],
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
