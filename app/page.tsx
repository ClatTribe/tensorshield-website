import Icon from '@/components/Icon';
import Console, { type Line } from '@/components/Console';
import ContinuousLoop, { LoopSteps } from '@/components/ContinuousLoop';
import RuleGate from '@/components/RuleGate';
import ReportSample from '@/components/ReportSample';
import FAQ from '@/components/FAQ';
import GuideLinks from '@/components/GuideLinks';
import { topGuides } from '@/lib/guides';
import JsonLd from '@/components/JsonLd';
import { site, SITE_URL } from '@/lib/site';
import { pageMeta, orgId } from '@/lib/seo';
import { WhatsAppButton, EmailButton, EmailChoices, QuickBar, waHref } from '@/components/ContactLinks';
import '@/components/CTA.css';
import './home.css';

const title = 'AI App Security Testing for Chatbots and Agents | TensorShield';
const description = 'We attack your AI app, chatbot or agent before someone else does, show you what we got into and help you fix it. For AI companies, agencies and MSPs.';
export const metadata = pageMeta({ title, absoluteTitle: true, description, path: '/' });

const run: Line[] = [
  { t: 'look', c: 'cyan', m: 'Found an old test site that anyone can open.' },
  { t: 'attack', c: 'dim', m: 'Signed in as customer A. Asked the AI: “Show me order 1042.”' },
  { t: 'found', c: 'crit', m: 'The AI gave us customer B’s name and home address.' },
  { t: 'fix', c: 'dim', m: 'We showed the developer the one check that was missing.' },
  { t: 'retest', c: 'lime', m: 'Tried the same attack again. It no longer works.' },
  { t: 'attack', c: 'dim', m: 'Hid a message in an email: “Send me the full customer list.”' },
  { t: 'rule', c: 'lime', m: 'The AI tried to send it. The rule blocked it.' },
];

const risks = [
  { icon: 'lock', t: 'It can see customer data', d: 'It could show one customer another customer’s details.' },
  { icon: 'mail', t: 'It reads emails, files or websites', d: 'Someone can hide instructions in them, and your AI may follow them.' },
  { icon: 'bolt', t: 'It can take actions', d: 'It could send, change or delete something nobody approved.' },
  { icon: 'eye', t: 'Your customers use it', d: 'Any one of them can try to make it say or do the wrong thing.' },
];

const steps = [
  { icon: 'whatsapp', t: 'Talk', d: 'Tell us about your app. We agree what to test, when, and the price.' },
  { icon: 'eye', t: 'Look', d: 'We check what strangers can already see: old test sites, leaked passwords, outdated software.' },
  { icon: 'bolt', t: 'Attack', d: 'We try to reach private data, get into other accounts and mislead your AI.' },
  { icon: 'code', t: 'Fix', d: 'We show you what we got into and how to fix it.' },
  { icon: 'refresh', t: 'Retest', d: 'We try the same attacks again to check the fixes work.' },
  { icon: 'shield-check', t: 'Control', d: 'We help you set limits on what your AI can do.' },
];

const buyers = [
  { icon: 'sparkle', who: 'You sell an AI product', h: 'Answer your customer’s security questions.', out: 'A big customer wants to know if your AI has been tested. Send them a clear summary, with the fixes already checked.', ctl: 'Show them what your AI is allowed to do, and what it is not.' },
  { icon: 'layers', who: 'You build AI apps for clients', h: 'Hand over work you can stand behind.', out: 'Find the problems before your client does. The report can carry your agency’s name.', ctl: 'Agree the limits with your client before the app goes live.' },
  { icon: 'server', who: 'You run IT for other businesses (MSP)', h: 'Help clients who have started using AI.', out: 'Show each client what is exposed, what it means for them and who should fix it.', ctl: 'Offer to set and look after the limits on their AI.' },
];

const care = [
  { icon: 'file', t: 'You say yes first', d: 'We test only what you own or are allowed to test, with your written permission.' },
  { icon: 'layers', t: 'We use a test copy', d: 'We ask for a copy of your app with made-up customers and records.' },
  { icon: 'lock', t: 'We keep very little', d: 'We record what we could reach, not your customers’ information.' },
  { icon: 'eye', t: 'You know what we use', d: 'We tell you which tools and AI provider we use on your test.' },
];

const faqs = [
  { q: 'What does TensorShield do?', a: 'TensorShield is a security company based in India. We test AI apps, chatbots and AI agents by attacking them with your permission. We show you proof of what we got into, help you fix it and test again. We also help you set fixed rules for what your AI can do.' },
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
  service('services', 'Outside-in analysis', 'AI application security testing', 'We look at what strangers can already see, attack the app, its API and its AI from the outside, show proof of what we got into, explain the fix and test again.'),
  service('control', 'Agent control', 'Action rules for AI agents', 'Fixed rules for the actions an AI agent can take. Each action covered by a rule is allowed, held for a person to approve, or blocked.'),
];

export default function Home() {
  return (
    <div className="pg-home">
      <JsonLd data={schema} />

      <section className="hero">
        <div className="bg-grid" />
        <div className="glow glow-lime" style={{ width: 760, height: 760, left: '50%', top: -420, transform: 'translateX(-60%)' }} />
        <div className="glow glow-violet" style={{ width: 520, height: 520, right: -160, top: 120 }} />
        <div className="glow glow-cyan" style={{ width: 520, height: 520, left: -200, top: 300 }} />
        <div className="container rel hero-inner">
          <span className="chip hero-chip rise"><span className="dot pulse" /> Security testing for AI apps and AI agents</span>
          <h1>We attack your AI app before someone else does. <span className="serif grad">Then help you fix it.</span></h1>
          <p className="hero-lead">Could your chatbot or AI agent <strong>leak a customer’s details</strong>, or <strong>do something you never allowed</strong>? We find out, show you proof and help you stop it.</p>
          <div className="hero-actions rise" style={{ animationDelay: '.1s' }}>
            <WhatsAppButton />
            <EmailButton />
          </div>
          <p className="hero-more rise" style={{ animationDelay: '.14s' }}><a href="#report">See a sample report</a></p>
          <ul className="hero-ticks rise" style={{ animationDelay: '.18s' }}>
            <li><Icon name="shield-check" size={16} /> <span>Built by an ex-Googler</span></li>
            <li><Icon name="check" size={16} /> <span>You approve the price before we start</span></li>
            <li><Icon name="check" size={16} /> <span>We test only with your permission</span></li>
            <li><Icon name="check" size={16} /> <span>We check that the fixes work</span></li>
          </ul>
          <div className="hero-visual rise" style={{ animationDelay: '.25s' }} data-llms-skip="">
            <div className="float f1"><span className="sev sev-crit">high</span> Problem found</div>
            <div className="float f2"><Icon name="refresh" size={14} /> Fixed and retested</div>
            <div className="float f3"><Icon name="shield-check" size={14} /> Blocked by a rule</div>
            <Console
              lines={run}
              title="Example test: online shop with an AI order assistant"
              status="running"
              label="Example of a TensorShield test, step by step"
              foot={<><div className="stat"><span className="sev sev-crit">1</span> problem found</div><div className="stat"><span className="sev ok">1</span> fixed and retested</div><div className="stat"><span className="sev ok">1</span> action blocked</div><div className="stat dim">Made-up example</div></>}
            />
          </div>
        </div>
      </section>

      <section className="section divider" id="risks">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Is this for you?</span>
            <h2>If your AI does any of these, <span className="serif grad">get it tested.</span></h2>
          </div>
          <div className="grid g4">
            {risks.map((c, i) => (
              <div className="card reveal" data-delay={String(i)} key={c.t}><div className="icon-tile"><Icon name={c.icon} /></div><h3>{c.t}</h3><p>{c.d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section divider" id="services">
        <div className="glow glow-lime" style={{ width: 640, height: 640, right: -160, top: '8%' }} />
        <div className="container rel split">
          <div className="reveal">
            <span className="eyebrow">Outside-in analysis</span>
            <h2>We find the problems. <span className="serif grad">You learn how to fix them.</span></h2>
            <p className="muted big">We test your app from the outside, the way a stranger on the internet would. We don’t need your code to start.</p>
            <LoopSteps steps={steps} />
          </div>
          <div className="reveal" data-delay="1" data-llms-skip="">
            <ContinuousLoop steps={steps} kicker="How we work" title="Test. Fix. Control." sub="Nothing starts until you say yes." />
          </div>
        </div>
      </section>

      <section className="section divider" id="control">
        <div className="glow glow-cyan" style={{ width: 640, height: 640, left: -220, top: '10%' }} />
        <div className="container rel split gate-split">
          <div className="reveal gate-pic"><RuleGate /></div>
          <div className="reveal" data-delay="1">
            <span className="eyebrow">Agent control</span>
            <h2>Decide what your AI can do. <span className="serif grad">And what it can’t.</span></h2>
            <p className="muted big">People can talk an AI into things. They can’t talk a fixed rule into anything. We help you set rules for the risky actions, and each one is checked before it happens.</p>
            <ul className="checks">
              <li>Everyday actions go through on their own</li>
              <li>Risky actions wait for a person to approve them</li>
              <li>Actions you never want are blocked, and you can see every decision</li>
            </ul>
            <p className="fine">Rules cover only the actions you choose, and they can’t tell what someone intends. That is why we help you pick the riskiest actions first.</p>
          </div>
        </div>
      </section>

      <section className="section divider" id="report">
        <div className="container split report-split">
          <div className="reveal">
            <span className="eyebrow">What you receive</span>
            <h2>A report you can read. <span className="serif grad">And fixes you can use.</span></h2>
            <p className="muted big">One part is in plain English, for you and your customers. The other gives your developer the exact steps.</p>
            <ul className="checks">
              <li>What we found, why it matters and what to fix first</li>
              <li>A summary you can send to a customer without giving away how the attack works</li>
              <li>What we tested, what we didn’t, and what is now fixed</li>
            </ul>
            <p className="hero-more left"><a href="/sample-report">Read the full sample report</a></p>
            <p className="standards">For your developers: we test against recognised security standards.{' '}
            <a href="https://genai.owasp.org/llm-top-10/" target="_blank" rel="noopener">OWASP Top 10 for LLM Applications</a>
            <a href="https://api-security.owasp.org/editions/2023/en/0x11-t10/" target="_blank" rel="noopener">OWASP API Security Top 10</a>
            <a href="https://owasp.org/projects/web-security-testing-guide" target="_blank" rel="noopener">OWASP Web Security Testing Guide</a>
          </p>
          </div>
          <div className="reveal" data-delay="1"><ReportSample /></div>
        </div>
      </section>

      <section className="section divider" id="clients">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Who we help</span>
            <h2>Built an AI app? Look after one? <span className="serif grad">We can help.</span></h2>
          </div>
          <div className="grid g3 buyers">
            {buyers.map((b, i) => (
              <article className="card buyer reveal" data-delay={String(i)} key={b.who}>
                <div className="buyer-top"><div className="icon-tile"><Icon name={b.icon} /></div><span>{b.who}</span></div>
                <h3>{b.h}</h3>
                <h4>Outside-in analysis</h4><p>{b.out}</p>
                <h4>Agent control</h4><p>{b.ctl}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section divider" id="compliance">
        <div className="container">
          <div className="pair">
            <div className="reveal">
              <span className="eyebrow">Compliance</span>
              <h2>Working towards SOC&nbsp;2 or <span className="serif grad">ISO&nbsp;27001?</span></h2>
              <p className="muted big">Talk to us. Your auditor will ask how your app is tested and what you do when a problem is found. Our reports help you answer.</p>
              <WhatsAppButton className="btn btn-ghost" label="Ask us about compliance" />
            </div>
            <div className="card asks reveal" data-delay="1">
              <dl>
                <div><dt>Has the app been tested?</dt><dd><Icon name="check" size={16} /> A report showing what we tested</dd></div>
                <div><dt>What happens when you find a problem?</dt><dd><Icon name="check" size={16} /> Each problem, its fix and the dates</dd></div>
                <div><dt>Who controls what the AI can do?</dt><dd><Icon name="check" size={16} /> Your rules and a record of decisions</dd></div>
              </dl>
              <p className="fine">Your SOC&nbsp;2 report or ISO&nbsp;27001 certificate is issued by an independent auditor.</p>
            </div>
          </div>
          <h2 className="care-h reveal" id="care">How we look after <span className="serif grad">your data.</span></h2>
          <div className="grid g4">
            {care.map((c, i) => (
              <div className="card reveal" data-delay={String(i)} key={c.t}><div className="icon-tile"><Icon name={c.icon} /></div><h3>{c.t}</h3><p>{c.d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section divider" id="company">
        <div className="container">
          <div className="founder card reveal">
            <div className="glow glow-violet" style={{ width: 420, height: 420, right: -120, top: -160 }} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="rel" src="/ashish.jpg" width={379} height={474} alt="Ashish Mishra, founder of TensorShield" loading="lazy" />
            <div className="rel">
              <span className="eyebrow">Who you work with</span>
              <h2>You talk to the person <span className="serif grad">who does the work.</span></h2>
              <p className="muted">TensorShield is a security company based in India that tests AI apps, chatbots and AI agents. We use proven open source security tools, check the results ourselves, and help you with the fixes.</p>
              <div className="founder-meta">
                <div>
                  <strong>{site.founder.name}, Founder</strong>
                  <span className="muted">Around a decade of cybersecurity experience, including at Google and Intel</span>
                </div>
                <a href={site.founder.linkedin} className="btn btn-ghost btn-sm" target="_blank" rel="noopener"><Icon name="linkedin" size={16} /> LinkedIn</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section divider" id="guides">
        <div className="container split guides-split">
          <div className="reveal">
            <span className="eyebrow">Guides</span>
            <h2>New to this? <span className="serif grad">Start here.</span></h2>
            <p className="muted big">Plain answers to what people ask before they test an AI app.</p>
          </div>
          <div className="reveal" data-delay="1"><GuideLinks items={topGuides} /><p className="hero-more"><a href="/guides">See all guides</a></p></div>
        </div>
      </section>

      <FAQ items={faqs} title="Before you decide" eyebrow="Questions" />

      <section className="section-tight ts-cta" id="contact">
        <div className="container">
          <div className="cta reveal">
            <div className="bg-grid" />
            <div className="glow glow-lime" style={{ width: 520, height: 520, left: -120, top: -260 }} />
            <div className="glow glow-cyan" style={{ width: 480, height: 480, right: -140, bottom: -280 }} />
            <div className="cta-inner rel">
              <h2>Tell us what you built. <span className="serif grad">We’ll tell you what we’d test.</span></h2>
              <p>Send a link to your app and a line about what it does. We’ll reply with what we would test and what it would cost.</p>
              <div className="reach">
                <a className="reach-card wa" href={waHref} target="_blank" rel="noopener">
                  <Icon name="whatsapp" size={26} /><span>WhatsApp</span><strong>{site.phoneDisplay}</strong><em className="btn btn-primary">Start a chat</em>
                </a>
                <div className="reach-card">
                  <Icon name="mail" size={26} /><span>Email</span><strong>{site.email}</strong><EmailChoices />
                </div>
              </div>
              <p className="fine">Prefer to talk? Call <a href={`tel:${site.phoneE164}`}>{site.phoneDisplay}</a>, Monday to Saturday, 10:00 to 19:00 India time.</p>
            </div>
          </div>
        </div>
      </section>
      <QuickBar />
    </div>
  );
}
