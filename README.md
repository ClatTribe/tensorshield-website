# TensorShield website

Website for TensorShield: one landing page, a set of guides and the legal pages. Old addresses redirect to the matching section (`next.config.ts`).
Built with **Next.js 16 (App Router)**, React 19, TypeScript and plain CSS. No tracking scripts. Deploys to Vercel.

## Run locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # production build (+ regenerates public/llms-full.txt)
npm run start      # serve the production build
npm run og         # re-render public/social.png after changing the headline
```

## Deploy on Vercel

1. Push this folder to GitHub (or set `website` as the **Root Directory** if you push the whole repo).
2. In Vercel: **Add New → Project →** import the repo. Next.js is detected automatically.
3. Environment variables (Project → Settings → Environment Variables):

| Variable | Purpose |
|---|---|
| `SITE_URL` | Your final domain, e.g. `https://tensorshield.ai`. Used for canonical URLs, sitemap, schema, llms.txt, security.txt. If unset, Vercel's production URL is used. |
| `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION` | Codes from Google Search Console and Bing Webmaster Tools, if you verify with a meta tag. |

4. Add your custom domain under Vercel → Domains, then redeploy.
5. Submit `https://yourdomain/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Where to edit things

| What | File |
|---|---|
| News strip at the top of the page (`news`) | `lib/site.ts` |
| Phone, email, founder, company identifiers (CIN, GSTIN, address) | `lib/site.ts` |
| Colours, fonts, spacing tokens | `app/globals.css` (`:root`) |
| Home page | `app/page.tsx` + `app/home.css` |
| Guides (add one here and it appears in the menu, sitemap and llms.txt) | `lib/guides.ts` (layout in `app/guides/`) |
| Full sample report | `app/sample-report/page.tsx` (keep in step with `components/ReportSample.tsx`) |
| Downloads: two customer check, prompt injection tests | `public/tools/` |
| Legal pages | `app/legal/*/page.tsx` (styles in `app/pages.css`) |
| Shared UI (menu, footer, contact buttons, example run, rule gate, sample report…) | `components/` |
| Security headers / CSP | `next.config.ts` |

Styling convention: each component or page has a root class (`ts-nav`, `pg-home`, …) and its CSS is prefixed with it, so styles never leak between pages.

## SEO and agentic SEO built in

- Per-page titles, descriptions, canonical URLs, Open Graph and Twitter cards (`lib/seo.ts`)
- `/guides`: one page per buyer question, with the short answer first and sources at the end
- JSON-LD: Organization, WebSite, WebPage, Service, Article, FAQPage, BreadcrumbList. Google stopped showing FAQ rich results in May 2026, so the visible answers matter more than the markup
- `/sitemap.xml`, `/robots.txt` that explicitly welcomes AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, …)
- `/llms.txt` (site summary for AI assistants), `/llms-full.txt` (home page and guides as text). Google ignores both; some AI tools read them
- `npm run indexnow` tells Bing and other IndexNow search engines about every page. Run it after a deploy that changes pages
- `/.well-known/security.txt` (RFC 9116) and a responsible disclosure policy

## Before launch

- Fill in `legal` in `lib/site.ts` once incorporated (shown in the footer; needed for Razorpay).
- Have a lawyer review `app/legal/*`.
