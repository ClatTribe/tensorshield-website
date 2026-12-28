// Single source of truth for brand, contact and company details.
// Set SITE_URL in Vercel (Project → Settings → Environment Variables) once the custom domain is live.
// Until then Vercel's production URL is used automatically.
export const SITE_URL = (
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'https://tensorshield.vercel.app')
).replace(/\/$/, '');

export const site = {
  name: 'TensorShield',
  description:
    'TensorShield tests AI apps and AI agents for security problems, helps fix what it finds, and sets limits on what the AI can do.',
  email: 'hello@tensorshield.in',
  phoneDisplay: '+91 80049 20400',
  phoneE164: '+918004920400',
  whatsapp: 'https://wa.me/918004920400',
  country: 'India',
  hours: 'Mon–Sat, 10:00–19:00 IST',
  founder: {
    name: 'Ashish Mishra',
    role: 'Founder',
    linkedin: 'https://www.linkedin.com/in/eashishm/',
    summary: 'around a decade of cybersecurity experience, including at Google and Intel',
  },
  // The strip at the very top of every page. Change it when there is news; empty text hides it.
  news: { tag: 'New', text: 'See what an AI app security report looks like', section: 'report' },
  // Fill these in once incorporated. Empty values are hidden from the footer.
  legal: {
    entity: '',
    cin: '',
    gstin: '',
    address: '',
  },
  updated: '2026-12-29', // home page
  legalUpdated: '2026-12-28', // legal pages
};
