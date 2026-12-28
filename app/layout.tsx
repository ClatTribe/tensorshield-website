import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import { Analytics } from '@vercel/analytics/next';
import JsonLd from '@/components/JsonLd';
import { site, SITE_URL } from '@/lib/site';
import { orgId } from '@/lib/seo';
import './globals.css';
import './pages.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap' });
const instrument = Instrument_Serif({ subsets: ['latin'], weight: '400', style: 'italic', variable: '--font-instrument', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${site.name} | Security testing for AI apps`, template: `%s | ${site.name}` },
  description: site.description,
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }, { url: '/icon-192.png', sizes: '192x192', type: 'image/png' }], apple: '/apple-touch-icon.png' },
  manifest: '/site.webmanifest',
  // Codes from Google Search Console and Bing Webmaster Tools, set in Vercel. Empty ones are left out.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport: Viewport = { themeColor: '#050608' };

const orgSchema = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': orgId,
    name: site.name,
    url: SITE_URL,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon-512.png`, width: 512, height: 512 },
    image: `${SITE_URL}/social.png`,
    description: site.description,
    disambiguatingDescription: 'A security testing company in India. Not connected to the 2025 research paper called TensorShield about on-device AI models.',
    email: site.email,
    telephone: site.phoneE164,
    founder: {
      '@type': 'Person', '@id': `${SITE_URL}/#founder`, name: site.founder.name, jobTitle: site.founder.role, image: `${SITE_URL}/ashish.jpg`,
      description: `Founder of ${site.name}, with ${site.founder.summary}`, worksFor: { '@id': orgId }, sameAs: [site.founder.linkedin],
    },
    areaServed: 'Worldwide',
    knowsAbout: ['AI application security', 'AI agent security', 'Prompt injection', 'Penetration testing', 'Security testing', 'API security testing', 'Web application security'],
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', telephone: site.phoneE164, email: site.email, areaServed: 'Worldwide', availableLanguage: ['English', 'Hindi'] }],
  },
  { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: SITE_URL, name: site.name, inLanguage: 'en', publisher: { '@id': orgId } },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${instrument.variable}`}>
      <head>
        <link rel="alternate" type="text/plain" title="LLM summary" href="/llms.txt" />
        <noscript><style>{'.reveal,.rise{opacity:1!important;transform:none!important}'}</style></noscript>
        <JsonLd data={orgSchema} />
      </head>
      <body>
        <a className="sr-only" href="#main">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <Reveal />
        <Analytics />
      </body>
    </html>
  );
}
