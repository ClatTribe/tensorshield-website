import Icon from '@/components/Icon';
import Film from '@/components/Film';
import RuleGate from '@/components/RuleGate';
import FounderStrip from '@/components/FounderStrip';
import ReportSample from '@/components/ReportSample';
import FAQ from '@/components/FAQ';
import GuideLinks from '@/components/GuideLinks';
import { topGuides } from '@/lib/guides';
import JsonLd from '@/components/JsonLd';
import { site, SITE_URL } from '@/lib/site';
import { pageMeta, orgId } from '@/lib/seo';
import { WhatsAppButton, EmailButton, EmailChoices, QuickBar, waHref } from '@/components/ContactLinks';
import './home.css';

const title = 'Get Hacked by Us, First: App & API Security Testing | TensorShield';
const description = 'We attack your app and its API before someone else does, show you what we got into and help you fix it. If your app uses AI, we test that too.';
export const metadata = pageMeta({ title, absoluteTitle: true, description, path: '/' });

const risks = [
  { t: 'It can see customer data', d: 'One customer could end up seeing another customer’s details.' },
  { t: 'It reads emails, files or websites', d: 'Someone can hide instructions in them, and your AI may follow them.' },
  { t: 'It can take actions', d: 'It could send, change or delete something you never approved.' },
  { t: 'Your customers use it', d: 'Any one of them can try to make it say or do the wrong thing.' },
];

const steps = [
  { t: 'You tell us about it', d: 'What your app does and what worries you. We agree what to test, when, and the price.' },
  { t: 'We look from outside', d: 'You see what strangers can already find: old test sites, leaked passwords, outdated software.' },
  { t: 'We try to get in', d: 'We go after private data and other people’s accounts, and try to mislead your AI.' },
  { t: 'You get the fixes', d: 'A clear report: what we got into, what it means for you, and how to fix it.' },
  { t: 'We check again', d: 'We repeat the same attacks, so you know the fixes work.' },
  { t: 'You stay in control', d: 'We help you set limits on what your AI can do.' },
];

const buyers = [
  { who: 'You sell an AI product', h: 'Answer your customer’s security questions.', out: 'A big customer wants to know if your AI has been tested. Send them a clear summary, with the fixes already checked.', ctl: 'Show them what your AI is allowed to do, and what it is not.' },
  { who: 'You build AI apps for clients', h: 'Hand over work you can stand behind.', out: 'Find the problems before your client does. The report can carry your agency’s name.', ctl: 'Agree the limits with your client before the app goes live.' },
  { who: 'You run IT for other businesses (MSP)', h: 'Help clients who have started using AI.', out: 'Show each client what is exposed, what it means for them and who should fix it.', ctl: 'Offer to set and look after the limits on their AI.' },
];

const care = [
  { t: 'You say yes first', d: 'We test only what you own or are allowed to test, with your written permission.' },
  { t: 'We use a test copy', d: 'We ask for a copy of your app with made-up customers and records.' },
  { t: 'We keep very little', d: 'We record what we could reach, not your customers’ information.' },
  { t: 'You know what we use', d: 'We tell you which tools and AI provider we use on your test.' },
];

const faqs = [
  { q: 'What does TensorShield do?', a: 'TensorShield is a security company based in India. We test apps and APIs, and the AI inside them, by attacking them with your permission. We show you proof of what we got into, help you fix it and test again. We also help you set fixed rules for what your AI can do.' },
  { q: 'What do you test?', a: 'The web app, the API behind it and the AI itself. We check whether one customer can see another’s data, whether hidden instructions can mislead the AI, and whether it can be made to do something nobody approved.' },
  { q: 'How is this different from a normal penetration test?', a: 'A normal penetration test looks at your website, API and servers, and may skip the AI. We also attack what the AI can be talked into, what it reads and what it can do.' },
  { q: 'What does it cost?', a: 'It depends on the size of your app and how many AI actions need limits. Tell us what you have built and we will give you a price. Nothing starts until you approve it.' },
  { q: 'Will this break our live app?', a: 'We ask for a test copy, so the attacks run there and not on your live app. You can stop the test at any time.' },
  { q: 'Do we need to change our code?', a: 'Not for the test itself. Agent control needs a small change to your app, and we guide your developer through it.' },
  { q: 'What do you need from us to start?', a: 'A link to your app, a line about what it does and your written permission. If you have a test copy, two made-up customer accounts let us check that one cannot see the other’s data.' },
  { q: 'Will our customer accept the report?', a: 'Ask them first. Some large companies accept only testers they have already approved. You can send them our sample report when you ask.' },
];

const service = (id: string, name: string, serviceType: string, text: string) => ({
  '@context': 'https://schema.org', '@type': 'Service', '@id': `${SITE_URL}/#${id}`, name, serviceType, description: text,
  url: `${SITE_URL}/#${id}`, provider: { '@id': orgId }, areaServed: 'Worldwide',
});
const schema = [
  { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${SITE_URL}/#webpage`, url: SITE_URL, name: title, description, inLanguage: 'en', dateModified: site.updated, isPartOf: { '@id': `${SITE_URL}/#website` }, about: { '@id': orgId } },
  {
    '@context': 'https://schema.org', '@type': 'VideoObject', '@id': `${SITE_URL}/#film`, name: 'He asked nicely', url: `${SITE_URL}/#film`, inLanguage: 'en',
    description: 'A 53 second film about an AI assistant that can open everything, and a stranger who gets in with one polite email. Inspired by real attacks.',
    thumbnailUrl: [`${SITE_URL}/film/he-asked-nicely.webp`], contentUrl: `${SITE_URL}/film/he-asked-nicely.mp4`, uploadDate: '2026-12-29T23:05:00+05:30', duration: 'PT53S', width: 720, height: 1280,
    transcript: 'You gave me all the keys. Then, a stranger asked me, nicely. Yes. For the bank, he needed your password. Hi, it’s me. I’m locked out again. That wasn’t you. That was me. Now, he was you. Yes. Yes. And then, he stopped. He works for TensorShield. You hired him. He showed you how he got in. You fixed it. Then, he sent me the same email. This time, I said, no. Get hacked. By us. First.',
    publisher: { '@id': orgId },
  },
  service('services', 'Outside-in analysis', 'Application and API security testing', 'We look at what strangers can already see, attack the app, its API and its AI from the outside, show proof of what we got into, explain the fix and test again.'),
  service('control', 'Agent control', 'Action rules for AI agents', 'Fixed rules for the actions an AI agent can take. Each action covered by a rule is allowed, held for a person to approve, or blocked.'),
];

export default function Home() {
  return (
    <div className="pg-dark pg-home">
      <JsonLd data={schema} />

      <section className="top">
        <div className="container">
          <h1><span>Get hacked </span><span>by us, first.</span></h1>
          <p className="lead">Could your app or its API leak a customer’s details, or do something you never allowed? With your permission, we try to make it happen first. You get proof, and help fixing it.</p>
          <div className="actions"><WhatsAppButton /><EmailButton /></div>
          <FounderStrip />
        </div>
      </section>

      <section className="section" id="risks">
        <div className="container">
          <h2><span>If your app does any of these, </span><span>get it tested.</span></h2>
          <dl className="says cards">
            {risks.map((c) => <div key={c.t}><dt>{c.t}.</dt><dd>{c.d}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="section" id="film">
        <div className="container film-split">
          <Film />
          <div>
            <h2><span>He didn’t break in. </span><span>He asked.</span></h2>
            <p className="muted big">If your app’s AI reads email and can open your files, one message may be all it takes. See how it happens.</p>
            <p className="film-true">Inspired by real attacks</p>
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <div className="container">
          <h2><span>We find the problems. </span><span>You get help fixing them.</span></h2>
          <p className="muted big">TensorShield does security testing for apps and APIs, and the AI inside them. We work from the outside, the way a stranger on the internet would, so you don’t need to share your code to start.</p>
          <ol className="steps">
            {steps.map((s) => <li key={s.t}><h3>{s.t}</h3><p>{s.d}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="section" id="control">
        <div className="container split gate-split">
          <div className="gate-pic"><RuleGate /></div>
          <div>
            <h2><span>Decide what your AI can do, </span><span>and what it can’t.</span></h2>
            <p className="muted big">People can talk an AI into things. A fixed rule doesn’t listen. Everyday actions go through, risky ones wait for someone on your team, and the ones you never want are blocked.</p>
            <p className="fine">Rules cover only the actions you choose, and they can’t tell what someone intends. That is why we help you pick the riskiest actions first.</p>
          </div>
        </div>
      </section>

      <section className="section" id="report">
        <div className="container split report-split">
          <div>
            <h2><span>A report you can read. </span><span>Fixes you can use.</span></h2>
            <p className="muted big">One part is in plain English, for you and your customers. The other gives your developer the exact steps. Both say what we tested, what we didn’t, and what is now fixed.</p>
            <p className="more"><a href="/sample-report">Read the full report from this test</a></p>
            <p className="standards">For your developers: we test against recognised security standards.{' '}
              <a href="https://genai.owasp.org/llm-top-10/" target="_blank" rel="noopener">OWASP Top 10 for LLM Applications</a>
              <a href="https://api-security.owasp.org/editions/2023/en/0x11-t10/" target="_blank" rel="noopener">OWASP API Security Top 10</a>
              <a href="https://owasp.org/projects/web-security-testing-guide" target="_blank" rel="noopener">OWASP Web Security Testing Guide</a>
            </p>
          </div>
          <ReportSample />
        </div>
      </section>

      <section className="section" id="clients">
        <div className="container">
          <h2>Built an AI app? Look after one?</h2>
          <div className="buyers">
            {buyers.map((b) => <article key={b.who}><h3>{b.who}</h3><p className="b-h">{b.h}</p><p>{b.out} {b.ctl}</p></article>)}
          </div>
        </div>
      </section>

      <section className="section" id="compliance">
        <div className="container split">
          <div>
            <h2>Working towards SOC&nbsp;2 or ISO&nbsp;27001?</h2>
            <WhatsAppButton className="btn btn-ghost" label="Ask us about compliance" />
          </div>
          <div>
            <dl className="asks">
              <div><dt>Has the app been tested?</dt><dd>A report showing what we tested</dd></div>
              <div><dt>What happens when you find a problem?</dt><dd>Each problem, its fix and the dates</dd></div>
              <div><dt>Who controls what the AI can do?</dt><dd>Your rules and a record of decisions</dd></div>
            </dl>
            <p className="fine">Your SOC&nbsp;2 report or ISO&nbsp;27001 certificate is issued by an independent auditor.</p>
          </div>
        </div>
      </section>

      <section className="section" id="care">
        <div className="container">
          <h2><span>We test with care. </span><span>Your data stays yours.</span></h2>
          <dl className="says cards">
            {care.map((c) => <div key={c.t}><dt>{c.t}.</dt><dd>{c.d}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="section" id="guides">
        <div className="container split guides-split">
          <div>
            <h2><span>New to this? </span><span>Start here.</span></h2>
            <p className="muted big">Plain answers to what people ask before they test an AI app.</p>
          </div>
          <div><GuideLinks items={topGuides} /><p className="more"><a href="/guides">See all guides</a></p></div>
        </div>
      </section>

      <FAQ items={faqs} title="Before you decide" />

      <section className="section last" id="contact">
        <div className="container">
          <h2><span>Tell us what you built. </span><span>We’ll tell you what we’d test.</span></h2>
          <p className="muted big">Send a link to your app and a line about what it does. You’ll get a plan and a price. Nothing starts until you say yes.</p>
          <div className="reach">
            <div><span>WhatsApp</span><strong>{site.phoneDisplay}</strong><a className="btn btn-primary" href={waHref} target="_blank" rel="noopener"><Icon name="whatsapp" /> Start a chat</a></div>
            <div><span>Email</span><strong>{site.email}</strong><EmailChoices /></div>
          </div>
          <p className="fine">Prefer to talk? Call <a href={`tel:${site.phoneE164}`}>{site.phoneDisplay}</a>, Monday to Saturday, 10:00 to 19:00 India time.</p>
        </div>
      </section>
      <QuickBar />
    </div>
  );
}
