import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/site-url';

const PUBLIC_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
}> = [
  { path: '', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/tentang', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/kegiatan', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/timeline', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/pendaftaran', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/partnership', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/partnership/sponsorship', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/partnership/media-partner', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/kontak', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/galeri', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/rekap-2025', changeFrequency: 'yearly', priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();

  return PUBLIC_ROUTES.map(({ path, changeFrequency, priority }) => ({
    url: `${siteUrl}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}

