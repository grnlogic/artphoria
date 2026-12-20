import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/site-url';

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // Keep API endpoints and private 4-digit form/exam codes out of search indexes.
        // Admin routes stay protected via noindex metadata rather than listing ADMIN_PATH publicly.
        disallow: ['/api/', '/f/'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}

