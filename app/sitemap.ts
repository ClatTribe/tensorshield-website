import type { MetadataRoute } from 'next';
import { guides, guidePath } from '@/lib/guides';
import { site, SITE_URL } from '@/lib/site';

const pages: [string, number][] = [
  ['/', 1],
  ['/legal/privacy', 0.2],
  ['/legal/terms', 0.2],
  ['/legal/refunds', 0.2],
  ['/legal/responsible-disclosure', 0.2],
];

export default function sitemap(): MetadataRoute.Sitemap {
  const newest = guides.map((g) => g.updated).sort().at(-1);
  return [
    ...pages.map(([path, priority]) => ({ url: `${SITE_URL}${path === '/' ? '' : path}`, lastModified: path === '/' ? site.updated : site.legalUpdated, priority })),
    { url: `${SITE_URL}/sample-report`, lastModified: site.updated, priority: 0.8 },
    { url: `${SITE_URL}/ethical-hackers`, lastModified: site.updated, priority: 0.6 },
    { url: `${SITE_URL}/guides`, lastModified: newest, priority: 0.7 },
    ...guides.map((g) => ({ url: `${SITE_URL}${guidePath(g.slug)}`, lastModified: g.updated, priority: 0.8 })),
  ];
}
