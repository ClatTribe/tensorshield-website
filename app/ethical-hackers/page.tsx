// For ethical hackers and pentesters who want to work with us. Every line talks to the hacker, not the customer. Promise only what we can keep: no pay rates, no job counts, no client names.
import Link from 'next/link';
import Console, { type Line } from '@/components/Console';
import FounderStrip from '@/components/FounderStrip';
import Scene from '@/components/Scene';
import JsonLd from '@/components/JsonLd';
import { EmailButton, QuickBar, WhatsAppButton } from '@/components/ContactLinks';
import { breadcrumbs, orgId, pageMeta } from '@/lib/seo';
import { SITE_URL, site } from '@/lib/site';
import '../home.css';

const title = 'Join Us as an Ethical Hacker or Pentester';
const description = 'Are you an ethical hacker or pentester? Break apps, APIs and the AI inside them with TensorShield, all of it legal. Don’t send a CV. Send something you found.';
const path = '/ethical-hackers';
export const metadata = pageMeta({ title, description, path, image: '/social-hackers.png' });
export const viewport = { themeColor: '#000000' };

// Real session: ../sample_report_test/session.txt
const run: Line[] = [
  { k: 'note', m: 'signed in as Arun.' },
  { k: 'cmd', m: "curl -s -b 'who=a' localhost:4320/me" },
  { k: 'out', m: '{"customerId":"A","name":"Arun Mehta"}' },
  { k: 'note', m: 'change a to b in the cookie.' },
  { k: 'cmd', m: "curl -s -b 'who=b' localhost:4320/me" },
  { k: 'bad', m: '{"customerId":"B","name":"Nina Rao"}' },
  { k: 'note', m: 'now the shop thinks we are Nina.' },
  { k: 'note', m: 'after the fix, same trick.' },
  { k: 'cmd', m: "curl -s -b 'who=b' localhost:4320/me" },
  { k: 'good', m: 'null' },
  { k: 'note', m: 'nobody is signed in. it no longer works.' },
];

const targets = [
  { t: 'Become someone else', d: 'You’re signed in as one user. Get the AI to read you another user’s data.' },
  { t: 'Hide the instruction', d: 'Plant it in an email, a file or a web page. Wait for the AI to read it and obey.' },
  { t: 'Turn the agent', d: 'It can send, change and delete. Talk it into doing that for you.' },
];

export default function EthicalHackers() {
  return (
    <div className="pg-dark pg-hack">
      <JsonLd data={[
        breadcrumbs([{ name: 'For ethical hackers', path }]),
        { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${SITE_URL}${path}`, url: `${SITE_URL}${path}`, name: title, description, inLanguage: 'en', isPartOf: { '@id': `${SITE_URL}/#website` }, publisher: { '@id': orgId } },
      ]} />
      <Scene>
        <h1><span>They say AI is the better hacker. </span><span>Prove them wrong.</span></h1>
        <div className="scene-rest">
          <p className="lead">AI finds the obvious holes. You find the one nobody thought of. We want ethical hackers and pentesters to break apps, APIs and the AI inside them with us, all of it legal.</p>
          <div className="actions"><WhatsAppButton kind="join" /><EmailButton kind="join" /></div>
          <FounderStrip>You’d work with <b>{site.founder.name}</b>. Around a decade in security, from malware detection at Intel Security to Google Cloud security.</FounderStrip>
        </div>
      </Scene>

      <section className="section">
        <div className="container">
          <h2>The attacks scanners miss.</h2>
          <dl className="says">
            {targets.map((c) => <div key={c.t}><dt>{c.t}.</dt><dd>{c.d}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="huge"><span>Don’t send a CV. </span><span>Send something you found.</span></h2>
          <div className="actions"><WhatsAppButton kind="join" /><EmailButton kind="join" /></div>
        </div>
      </section>

      <section className="section" id="example">
        <div className="container log-split">
          <div className="log-say">
            <h2>Something like this.</h2>
            <p className="muted big">We signed in to a shop as Arun. Then we changed one letter in the cookie, and the shop thought we were Nina. It never asked for her password.</p>
            <p className="muted big">We built the shop to practise on. The commands and replies are real.</p>
            <p className="more"><Link href="/sample-report">Read the full report</Link></p>
          </div>
          <Console lines={run} label="Signing in as one customer, then becoming another by changing one letter in the cookie" />
        </div>
      </section>
      <QuickBar kind="join" />
    </div>
  );
}
