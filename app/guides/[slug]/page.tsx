import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import JsonLd from '@/components/JsonLd';
import GuideLinks from '@/components/GuideLinks';
import Icon from '@/components/Icon';
import TierCalculator from '@/components/TierCalculator';
import { EmailButton, WhatsAppButton } from '@/components/ContactLinks';
import { guide, guidePath, guides, type Section } from '@/lib/guides';
import { breadcrumbs, orgId, pageMeta } from '@/lib/seo';
import { site, SITE_URL } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: Props) {
  const g = guide((await params).slug);
  if (!g) return {};
  const path = guidePath(g.slug);
  return pageMeta({ title: g.title, description: g.description, path, image: `${path}/card.png`, article: { published: g.published, updated: g.updated } });
}

const OWN = 'https://www.tensorshield.in';

// Turns [words](address) into a link. Everything else stays plain text.
function rich(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (m?.[2].startsWith(OWN)) return <Link href={m[2].slice(OWN.length)} key={i}>{m[1]}</Link>;
    return m ? <a href={m[2]} target="_blank" rel="noopener" key={i}>{m[1]}</a> : part;
  });
}

const anchor = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const longDate = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

function Block({ s, first }: { s: Section; first: boolean }) {
  return (
    <section>
      <h2 id={anchor(s.h)} className={first ? 'section-0' : undefined}>{s.h}</h2>
      {s.p?.map((t) => <p key={t}>{rich(t)}</p>)}
      {s.steps && <ol>{s.steps.map((t) => <li key={t}>{rich(t)}</li>)}</ol>}
      {s.list && <ul>{s.list.map((t) => <li key={t}>{rich(t)}</li>)}</ul>}
      {s.table && (
        <div className="table-wrap" tabIndex={0} role="region" aria-label={s.h}>
          <table>
            <thead><tr>{s.table.head.map((h, i) => (h ? <th scope="col" key={i}>{h}</th> : <td key={i} />))}</tr></thead>
            <tbody>{s.table.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => (i === 0 ? <th scope="row" key={i}>{c}</th> : <td key={i}>{c}</td>))}</tr>)}</tbody>
          </table>
        </div>
      )}
      {s.tool === 'tier' && <TierCalculator />}
      {s.get && <p className="get"><a className="btn btn-ghost" href={s.get.href} download><Icon name="file" /> {s.get.label}</a><span>{s.get.note}</span></p>}
      {s.after && <p>{rich(s.after)}</p>}
    </section>
  );
}

export default async function GuidePage({ params }: Props) {
  const g = guide((await params).slug);
  if (!g) notFound();
  const url = `${SITE_URL}${guidePath(g.slug)}`;
  const schema = [
    breadcrumbs([{ name: 'Guides', path: '/guides' }, { name: g.short, path: guidePath(g.slug) }]),
    {
      '@context': 'https://schema.org', '@type': 'Article', '@id': `${url}#article`, mainEntityOfPage: url,
      headline: g.h1, description: g.description, abstract: g.answer, image: [`${url}/card.png`], inLanguage: 'en',
      datePublished: `${g.published}T00:00:00+05:30`, dateModified: `${g.updated}T00:00:00+05:30`,
      author: { '@type': 'Organization', '@id': orgId, name: site.name, url: SITE_URL },
      publisher: { '@type': 'Organization', '@id': orgId, name: site.name, url: SITE_URL },
      citation: g.sources.map((s) => s.url),
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage', '@id': `${url}#faq`,
      mainEntity: g.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];
  const related = g.related.map((s) => guide(s)).filter((x) => x !== undefined);

  return (
    <article className="pg-guides">
      <JsonLd data={schema} />
      <header className="g-hero">
        <div className="bg-grid" />
        <div className="container narrow rel">
          <nav className="crumbs" aria-label="Breadcrumb" data-llms-skip=""><ol><li><Link href="/">Home</Link></li><li><Link href="/guides">Guides</Link></li><li aria-current="page">{g.short}</li></ol></nav>
          <h1>{g.h1}</h1>
          <div className="tldr"><strong>Short answer</strong><p>{g.answer}</p></div>
          <p className="byline">By <Link href="/#company">TensorShield</Link>. Updated <time dateTime={g.updated}>{longDate(g.updated)}</time>.</p>
        </div>
      </header>
      <div className="section-tight" style={{ paddingTop: 16 }}>
        <div className="container narrow">
          <div className="prose">
            {g.sections.map((s, i) => <Block s={s} first={i === 0} key={s.h} />)}
            <section>
              <h2 id="questions">Common questions</h2>
              {g.faqs.map((f) => <div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}
            </section>
            <section className="sources">
              <h2 id="sources">Sources and further reading</h2>
              <ul>{g.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener">{s.name}</a></li>)}</ul>
            </section>
          </div>
          <div data-llms-skip="">
            <aside className="card g-cta">
              <h2>Want us to test your AI app?</h2>
              <p>Send a link and a line about what it does. We’ll reply with what we would test and what it would cost.</p>
              <div className="row"><WhatsAppButton /><EmailButton /></div>
            </aside>
            <nav className="g-related" aria-labelledby="related"><h2 id="related">Read next</h2><GuideLinks items={related} /></nav>
          </div>
        </div>
      </div>
    </article>
  );
}
