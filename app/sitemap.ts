import type { MetadataRoute } from 'next';
import { site, SITE_URL } from '@/lib/site';

const pages: [string, number][] = [
  ['/', 1],
  ['/legal/privacy', 0.2],
  ['/legal/terms', 0.2],
  ['/legal/refunds', 0.2],
  ['/legal/responsible-disclosure', 0.2],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(([path, priority]) => ({ url: `${SITE_URL}${path === '/' ? '' : path}`, lastModified: site.updated, priority }));
}
