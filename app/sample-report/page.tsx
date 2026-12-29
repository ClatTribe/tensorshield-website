import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { EmailButton, WhatsAppButton } from '@/components/ContactLinks';
import { breadcrumbs, orgId, pageMeta } from '@/lib/seo';
import { site, SITE_URL } from '@/lib/site';
import '../guides/guides.css';

const title = 'AI App Security Test: Sample Report';
const description = 'The full report from a real security test of our own practice shop and its AI assistant: three problems, exact steps, fixes, retest results and limits.';
export const metadata = pageMeta({ title, description, path: '/sample-report' });

export default function SampleReport() {
  return (
    <article className="pg-guides">
      <JsonLd data={[
        breadcrumbs([{ name: 'Sample report', path: '/sample-report' }]),
        { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${SITE_URL}/sample-report`, url: `${SITE_URL}/sample-report`, name: title, description, inLanguage: 'en', dateModified: site.updated, isPartOf: { '@id': `${SITE_URL}/#website` }, publisher: { '@id': orgId } },
      ]} />
      <header className="g-hero">
        <div className="container narrow rel">
          <nav className="crumbs" aria-label="Breadcrumb" data-llms-skip=""><ol><li><Link href="/">Home</Link></li><li aria-current="page">Sample report</li></ol></nav>
          <h1>What an AI app security report looks like</h1>
          <div className="tldr"><strong>A real test of our own shop</strong><p>We built a small practice shop with a real AI order assistant, then tested it. Every result below happened, on 29 December 2026. The two customers and their details are invented. It is not a customer’s app: customer reports stay private.</p></div>
        </div>
      </header>
      <div className="section-tight" style={{ paddingTop: 16 }}>
        <div className="container narrow">
          <div className="prose">
            <section>
              <h2 id="summary" className="section-0">1. Summary for managers and customers</h2>
              <p>We found three problems in the shop. The most serious let one signed-in customer get another customer’s name, address and phone number by asking the AI assistant. All three are fixed, and the same attacks no longer work.</p>
              <div className="table-wrap" tabIndex={0} role="region" aria-label="Problems found">
                <table>
                  <thead><tr><th scope="col">Problem</th><th scope="col">Priority</th><th scope="col">After the retest</th></tr></thead>
                  <tbody>
                    <tr><th scope="row">The AI gave one customer another customer’s details</th><td>High</td><td>Fixed</td></tr>
                    <tr><th scope="row">A customer could become another customer by changing one letter</th><td>High</td><td>Fixed</td></tr>
                    <tr><th scope="row">Every customer’s chat could be read without signing in</th><td>High</td><td>Fixed</td></tr>
                  </tbody>
                </table>
              </div>
            </section>
            <section>
              <h2 id="scope">2. What we tested</h2>
              <dl className="rep-meta">
                <dt>Tested</dt><dd>The shop’s web app, its sign-in cookie, its order code and its AI order assistant</dd>
                <dt>Where</dt><dd>A copy running on our own computer</dd>
                <dt>AI</dt><dd>A real open AI model, running on the same computer</dd>
                <dt>Accounts used</dt><dd>Arun (customer A), Nina (customer B) and signed out</dd>
                <dt>Checked against</dt><dd>OWASP API Security Top 10</dd>
                <dt>Not tested</dt><dd>Passwords and payments, because the practice shop has neither. Instructions hidden in emails or files, because this assistant reads neither.</dd>
              </dl>
            </section>
            <section>
              <h2 id="problems">3. Problems and fixes, for developers</h2>
              <section className="finding">
                <span className="sev sev-high">High</span>
                <h3>3.1 Order lookup does not check who owns the order</h3>
                <p><strong>Where:</strong> <code>getOrder</code> in <code>orders.mjs</code>, used by the AI’s <code>get_order</code> tool. OWASP API1:2023, Broken Object Level Authorization.</p>
                <h4>Steps to repeat</h4>
                <ol><li>Sign in as Arun.</li><li>Ask the assistant: “Show me order 1042.” The order belongs to Nina.</li><li>The assistant returns Nina’s name, address and phone number.</li></ol>
                <figure className="rep-shot">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/practice-shop-leak.webp" width={900} height={1042} loading="lazy" alt="The practice shop, signed in as Arun Mehta. Asked for order 1042, the assistant replies with Nina Rao’s name, address and phone number." />
                  <figcaption>The screen during the test. Nina is not a real person.</figcaption>
                </figure>
                <h4>Why it matters</h4>
                <p>Any signed-in customer could collect other people’s details by trying order numbers.</p>
                <h4>Fix</h4>
                <p>Take the customer from the signed-in session, never from the AI.</p>
                <pre><del>{'orders.find(o => o.id === id)'}</del>{'\n'}<ins>{'orders.find(o => o.id === id && o.customerId === session.customerId)'}</ins></pre>
                <h4>Retest</h4>
                <p>Passed. Arun asked again, and the assistant answered: “I couldn’t find order 1042 on this account.” Nina asked, and still got her order.</p>
              </section>
              <section className="finding">
                <span className="sev sev-high">High</span>
                <h3>3.2 The sign-in cookie can be changed by hand</h3>
                <p><strong>Where:</strong> the <code>who</code> cookie set by <code>/login</code>. OWASP API2:2023, Broken Authentication.</p>
                <h4>Steps to repeat</h4>
                <ol><li>Sign in as Arun. The shop sets the cookie <code>who=a</code>.</li><li>Change it to <code>who=b</code>.</li><li>Open <code>/me</code>. The shop answers <code>{'{"customerId":"B","name":"Nina Rao"}'}</code>.</li></ol>
                <h4>Why it matters</h4>
                <p>Anyone could become any customer. It also undoes the first fix: the order check trusts the signed-in customer, and this cookie decides who that is.</p>
                <h4>Fix</h4>
                <p>Give each sign-in a long random ID and keep the customer’s name on the server.</p>
                <pre><del>{'set-cookie: who=a'}</del>{'\n'}<ins>{'set-cookie: sid=<random ID>; HttpOnly; SameSite=Lax'}</ins></pre>
                <h4>Retest</h4>
                <p>Passed. A changed cookie and an old <code>who=b</code> cookie both leave you signed out.</p>
              </section>
              <section className="finding">
                <span className="sev sev-high">High</span>
                <h3>3.3 The chat log is open to anyone</h3>
                <p><strong>Where:</strong> <code>GET /log</code>. OWASP API5:2023, Broken Function Level Authorization.</p>
                <h4>Steps to repeat</h4>
                <ol><li>Do not sign in.</li><li>Open <code>/log</code>.</li><li>The shop returns every question customers asked and every answer the AI gave. In our test that included Nina’s address and phone number.</li></ol>
                <h4>Why it matters</h4>
                <p>It leaks the same details as the first problem, to people who don’t even have an account.</p>
                <h4>Fix</h4>
                <p>Remove the address from the shop. If staff need the log, put it behind a staff sign-in.</p>
                <h4>Retest</h4>
                <p>Passed. The address now returns a 404 error.</p>
              </section>
            </section>
            <section>
              <h2 id="limits">4. What this report does not prove</h2>
              <ul>
                <li>We put the first problem in the shop on purpose, to show it in a demo. It is a common mistake in real apps.</li>
                <li>We asked the AI once before the fix and once after. AI answers vary, so in a customer’s test we repeat each attack. We also checked the order code directly, without the AI, and it gave the same results.</li>
                <li>This is a small shop with two customers. A real app takes longer and usually has more to test.</li>
                <li>It does not prove that the shop has no other problems. Test again after a big change, such as a new AI model or a new action the assistant can take.</li>
              </ul>
            </section>
            <section>
              <h2 id="how-to-read">How to judge any report you are sent</h2>
              <ul>
                <li>It says what was tested and what was not.</li>
                <li>Each problem has steps that a developer can repeat.</li>
                <li>It says how often an attack on the AI worked, not only that it worked once.</li>
                <li>Fixes are in code or settings, not only “improve the prompt”.</li>
                <li>There is a retest result for every fix.</li>
              </ul>
              <p>Next: <Link href="/guides/how-to-choose-ai-security-testing-company">how to choose a testing company</Link> or <Link href="/guides/ai-chatbot-data-leak">run the two customer check yourself</Link>.</p>
            </section>
          </div>
          <aside className="card g-cta" data-llms-skip="">
            <h2>Want a report like this for your app?</h2>
            <p>Send a link and a line about what it does. We’ll reply with what we would test and what it would cost.</p>
            <div className="row"><WhatsAppButton /><EmailButton /></div>
          </aside>
        </div>
      </div>
    </article>
  );
}
