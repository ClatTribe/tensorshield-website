import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import GuideLinks from '@/components/GuideLinks';
import { guide, guides, guidePath } from '@/lib/guides';
import { breadcrumbs, orgId, pageMeta } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

const title = 'AI App Security Guides';
const description = 'Plain answers to common questions about AI app security: how testing works, what it costs, prompt injection, data leaks, SOC 2 and ISO 27001.';
// Every guide belongs to one group. A guide left out would only be reachable from other guides, so the build stops.
const groups: [string, string[]][] = [
  ['Start here', ['ai-app-security-testing', 'ai-security-testing-vs-penetration-testing', 'ai-app-security-testing-cost', 'how-to-choose-ai-security-testing-company']],
  ['Test your own app', ['ai-chatbot-data-leak', 'prompt-injection-testing', 'ai-app-security-checklist']],
  ['Customers, audits and rules', ['ai-security-questions-from-customers', 'soc-2-iso-27001-ai-testing', 'cert-in-ai-security-audit-guidelines']],
];
const missing = guides.filter((g) => !groups.some(([, slugs]) => slugs.includes(g.slug)));
if (missing.length) throw new Error(`Add to a group in app/guides/page.tsx: ${missing.map((g) => g.slug).join(', ')}`);

export const metadata = pageMeta({ title, description, path: '/guides' });

export default function Guides() {
  return (
    <div className="pg-guides">
      <JsonLd data={[
        breadcrumbs([{ name: 'Guides', path: '/guides' }]),
        {
          '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': `${SITE_URL}/guides`, url: `${SITE_URL}/guides`, name: title, description, publisher: { '@id': orgId },
          mainEntity: { '@type': 'ItemList', itemListElement: guides.map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: g.h1, url: `${SITE_URL}${guidePath(g.slug)}` })) },
        },
      ]} />
      <section className="g-hero">
        <div className="bg-grid" />
        <div className="container narrow rel">
          <nav className="crumbs" aria-label="Breadcrumb"><ol><li><Link href="/">Home</Link></li><li aria-current="page">Guides</li></ol></nav>
          <h1>AI app security, <span className="serif grad">in plain English.</span></h1>
          <p className="g-lead">Short answers to the questions people ask before they test a chatbot, AI app or AI agent.</p>
        </div>
      </section>
      <section className="section-tight" style={{ paddingTop: 0 }}><div className="container narrow">
        {groups.map(([name, slugs]) => <section className="g-group" key={name}><h2>{name}</h2><GuideLinks items={slugs.map((s) => guide(s)!)} /></section>)}
      </div></section>
    </div>
  );
}
