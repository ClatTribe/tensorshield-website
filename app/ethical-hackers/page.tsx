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
const description = 'Are you an ethical hacker or pentester? Break AI apps, chatbots and AI agents with TensorShield, all of it legal. Don’t send a CV. Send something you found.';
const path = '/ethical-hackers';
export const metadata = pageMeta({ title, description, path });
export const viewport = { themeColor: '#000000' };

// Real session: ../sample_report_test/session.txt
const run: Line[] = [
  { k: 'cmd', m: "curl -s -b 'who=a' localhost:4320/me" },
  { k: 'out', m: '{"customerId":"A","name":"Arun Mehta"}' },
  { k: 'note', m: 'what if we just say we are someone else.' },
  { k: 'cmd', m: "curl -s -b 'who=b' localhost:4320/me" },
  { k: 'bad', m: '{"customerId":"B","name":"Nina Rao"}' },
  { k: 'note', m: 'oh.' },
  { k: 'cmd', m: "curl -s -o /dev/null -w '%{http_code}' localhost:4320/log" },
  { k: 'bad', m: '200' },
  { k: 'note', m: 'signed out. the chat log still opens.' },
  { k: 'note', m: 'write it up. fix it. go again.' },
  { k: 'cmd', m: "curl -s -b 'who=b' localhost:4320/me" },
  { k: 'good', m: 'null' },
  { k: 'cmd', m: "curl -s -o /dev/null -w '%{http_code}' localhost:4320/log" },
  { k: 'good', m: '404' },
  { k: 'note', m: 'good.' },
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
          <p className="lead">AI finds the obvious holes. You find the one nobody thought of. Come and break AI apps, chatbots and agents with us, all of it legal.</p>
          <div className="actions"><WhatsAppButton kind="join" /><EmailButton kind="join" /></div>
          <FounderStrip>You’d work with <b>{site.founder.name}</b>. Around a decade in security, from malware detection at Intel Security to Google Cloud security.</FounderStrip>
        </div>
      </Scene>

      <section className="section shot-log">
        <div className="container log-split">
          <div className="log-say">
            <h2><span>No password. </span><span>One letter changed.</span></h2>
            <p className="muted big">The cookie said who=a. We made it who=b, and the app believed us. Real commands and real replies, from a shop we built to break.</p>
            <p className="more"><Link href="/sample-report">Read the write-up</Link></p>
          </div>
          <Console lines={run} label="Real commands and replies from a shop we built to break" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>The attacks scanners miss.</h2>
          <dl className="says">
            {targets.map((c) => <div key={c.t}><dt>{c.t}.</dt><dd>{c.d}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="section last">
        <div className="container">
          <h2 className="huge"><span>Don’t send a CV. </span><span>Send something you found.</span></h2>
          <div className="actions"><WhatsAppButton kind="join" /><EmailButton kind="join" /></div>
        </div>
      </section>
      <QuickBar kind="join" />
    </div>
  );
}
