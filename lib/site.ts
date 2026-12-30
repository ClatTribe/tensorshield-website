// Single source of truth for brand, contact and company details.
// Set SITE_URL in Vercel (Project → Settings → Environment Variables) once the custom domain is live.
// Until then Vercel's production URL is used automatically.
export const SITE_URL = (
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'https://tensorshield.vercel.app')
).replace(/\/$/, '');

export const site = {
  name: 'TensorShield',
  tagline: 'Get hacked by us, first',
  description:
    'TensorShield tests apps and APIs, and the AI inside them, for security problems, helps fix what it finds, and sets limits on what the AI can do.',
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
    summary: 'around a decade of cybersecurity experience, including Google Cloud security and malware detection at Intel Security, and a short time on Gemini',
  },
  // Fill these in once incorporated. Empty values are hidden from the footer.
  legal: {
    entity: '',
    cin: '',
    gstin: '',
    address: '',
  },
  updated: '2026-12-30', // home page
  legalUpdated: '2026-12-29', // legal pages
};
