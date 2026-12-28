# TensorShield website

Website for TensorShield: one landing page plus the legal pages. Old addresses redirect to the matching section (`next.config.ts`).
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

4. Add your custom domain under Vercel → Domains, then redeploy.
5. Submit `https://yourdomain/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Where to edit things

| What | File |
|---|---|
| News strip at the top of the page (`news`) | `lib/site.ts` |
| Phone, email, founder, company identifiers (CIN, GSTIN, address) | `lib/site.ts` |
| Colours, fonts, spacing tokens | `app/globals.css` (`:root`) |
| Home page | `app/page.tsx` + `app/home.css` |
| Legal pages | `app/legal/*/page.tsx` (styles in `app/pages.css`) |
| Shared UI (menu, footer, contact buttons, example run, rule gate, sample report…) | `components/` |
| Security headers / CSP | `next.config.ts` |

Styling convention: each component or page has a root class (`ts-nav`, `pg-home`, …) and its CSS is prefixed with it, so styles never leak between pages.

## SEO and agentic SEO built in

- Per-page titles, descriptions, canonical URLs, Open Graph and Twitter cards (`lib/seo.ts`)
- JSON-LD: Organization, WebSite, Service, FAQPage, BreadcrumbList
- `/sitemap.xml`, `/robots.txt` that explicitly welcomes AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, …)
- `/llms.txt` (site summary for AI assistants), `/llms-full.txt` (home page as text)
- `/.well-known/security.txt` (RFC 9116) and a responsible disclosure policy

## Before launch

- Fill in `legal` in `lib/site.ts` once incorporated (shown in the footer; needed for Razorpay).
- Have a lawyer review `app/legal/*`.
