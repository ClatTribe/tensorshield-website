import type { NextConfig } from 'next';

const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self' mailto:",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ');

// The site is one landing page, the guides and the legal pages. Old addresses lead to the closest match.
// They are permanent, so search engines pass the old address's standing to the new one.
const moved: [string, string][] = [
  ['/platform', '/#services'],
  ['/solutions/:slug*', '/#clients'],
  ['/compliance/:slug*', '/guides/soc-2-iso-27001-ai-testing'],
  ['/vapt-india', '/guides/ai-security-testing-vs-penetration-testing'],
  ['/trust', '/#care'],
  ['/about', '/#company'],
  ['/pricing', '/guides/ai-app-security-testing-cost'],
  ['/pricing.json', '/llms.txt'],
  ['/contact', '/#contact'],
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      // One address only: the copy on Vercel's own address leads to the real site.
      { source: '/:path*', has: [{ type: 'host' as const, value: 'tensorshield-website.vercel.app' }], destination: 'https://www.tensorshield.in/:path*', permanent: true },
      ...moved.map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          { key: 'Content-Security-Policy', value: csp },
        ],
      },
      {
        source: '/(llms.txt|llms-full.txt)',
        headers: [{ key: 'Access-Control-Allow-Origin', value: '*' }],
      },
    ];
  },
};

export default nextConfig;
