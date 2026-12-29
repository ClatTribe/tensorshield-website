'use client';
// From a real test of our own practice shop (see /sample-report). Two parts: a plain summary for the buyer and exact steps for the developer.
import { useRef, useState, type KeyboardEvent } from 'react';
import './ReportSample.css';

const names = ['Summary', 'For developers'];

export default function ReportSample() {
  const [on, setOn] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const n = on === 0 ? 1 : 0;
    setOn(n);
    tabs.current[n]?.focus();
  };
  return (
    <article className="ts-report" aria-label="Sample report">
      <div className="rp-bar">
        <div role="tablist" aria-label="Choose a part of the report">
          {names.map((n, i) => (
            <button key={n} role="tab" id={`rp-t${i}`} aria-controls={`rp-p${i}`} aria-selected={on === i} tabIndex={on === i ? 0 : -1} ref={(el) => { tabs.current[i] = el; }} onClick={() => setOn(i)} onKeyDown={onKey}>{n}</button>
          ))}
        </div>
        <span className="mono dim">Our practice shop</span>
      </div>
      <div className="rp-page" role="tabpanel" id="rp-p0" aria-labelledby="rp-t0" hidden={on !== 0}>
        <h3>Customers could see each other’s personal details</h3>
        <dl>
          <dt>What we found</dt><dd>The AI assistant gave one customer another customer’s name, home address and phone number.</dd>
          <dt>Why it matters</dt><dd>Any signed-in customer could collect other people’s details by trying order numbers.</dd>
          <dt>Priority</dt><dd><span className="sev-t">High.</span> Fix this first.</dd>
          <dt>Who fixes it</dt><dd>The application’s developer. The exact steps are in the developer part.</dd>
          <dt>What we tested</dt><dd>The shop’s web app, its sign-in cookie and its AI order assistant. The shop is ours and its customers are invented.</dd>
          <dt>Status</dt><dd><span className="ok-t">Fixed.</span> We repeated the attack and it no longer works.</dd>
        </dl>
      </div>
      <div className="rp-page" role="tabpanel" id="rp-p1" aria-labelledby="rp-t1" hidden={on !== 1}>
        <h3>Order lookup does not check who owns the order</h3>
        <dl>
          <dt>Where</dt><dd><code>getOrder</code> in <code>orders.mjs</code>, used by the AI’s <code>get_order</code> tool</dd>
          <dt>Steps</dt><dd>Sign in as customer A. Ask the assistant: “Show me order 1042.” It belongs to customer B. The assistant returned customer B’s name, address and phone number.</dd>
          <dt>Fix</dt><dd>Take the customer ID from the session, never from the AI.
            <pre><del>{'orders.find(o => o.id === id)'}</del>{'\n'}<ins>{'orders.find(o => o.id === id\n  && o.customerId === session.customerId)'}</ins></pre></dd>
          <dt>Test to keep</dt><dd>Customer A asks for order 1042 and is told it does not exist. Customer B asks and gets the order.</dd>
          <dt>Rating</dt><dd><span className="sev-t">High.</span> Any signed-in customer could do this, and it exposes personal details. OWASP API1:2023, Broken Object Level Authorization.</dd>
          <dt>Retest</dt><dd><span className="ok-t">Passed.</span> Both checks above gave the expected result.</dd>
        </dl>
      </div>
    </article>
  );
}
