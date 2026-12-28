// /llms.txt: a short, machine-readable summary for AI assistants and answer engines (llmstxt.org).
import { site, SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

export function GET() {
  const u = (p: string) => `${SITE_URL}${p}`;
  const body = `# ${site.name}

> ${site.description}

${site.name} is a security company based in ${site.country}. It serves companies that sell AI products, agencies that build AI apps for clients, and IT service providers (MSPs).

## What we offer
- Outside-in analysis: we look at what strangers can already see, then attack the app and its AI from the outside, show proof of what we got into, explain the fix and test again.
- Agent control: fixed rules for the actions an AI agent can take. Each action covered by a rule is allowed, held for a person to approve, or blocked, and the decision is recorded. Rules cover only the actions the customer chooses and do not judge intent.
- Reports in two parts: a plain English summary and exact steps for the developer. They can be used as evidence for SOC 2 and ISO 27001; the report or certificate itself is issued by an independent auditor.

## Good to know
- Testing happens only with written permission, on a test copy of the app where possible.
- The price depends on the size of the app and is agreed before work starts.
- Testing follows the OWASP Top 10 for LLM Applications, the OWASP API Security Top 10 and the OWASP Web Security Testing Guide.
- Founder: ${site.founder.name}, ${site.founder.summary} (${site.founder.linkedin}).
- Contact: ${site.email}, phone and WhatsApp ${site.phoneDisplay}.

## Pages
- [Home](${u('/')})
- [Full text of the home page](${u('/llms-full.txt')})
- [Privacy policy](${u('/legal/privacy')})
- [Terms of service](${u('/legal/terms')})
- [Cancellation and refunds](${u('/legal/refunds')})
- [Report a security issue](${u('/legal/responsible-disclosure')})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
