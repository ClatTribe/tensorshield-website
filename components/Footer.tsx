import Link from 'next/link';
import Logo from './Logo';
import Icon from './Icon';
import { site } from '@/lib/site';
import { topGuides, guidePath } from '@/lib/guides';
import './Footer.css';

const cols = [
  { title: 'TensorShield', links: [['/#services', 'How it works'], ['/#control', 'Agent control'], ['/sample-report', 'Sample report'], ['/#compliance', 'SOC 2 and ISO 27001'], ['/ethical-hackers', 'For ethical hackers'], ['/#contact', 'Contact']] },
  { title: 'Guides', links: [...topGuides.map((g) => [guidePath(g.slug), g.short]), ['/guides', 'All guides']] },
  { title: 'Legal', links: [['/legal/privacy', 'Privacy policy'], ['/legal/terms', 'Terms of service'], ['/legal/refunds', 'Cancellation and refunds'], ['/legal/responsible-disclosure', 'Report a security issue']] },
];

export default function Footer() {
  const ids = [site.legal.cin && `CIN ${site.legal.cin}`, site.legal.gstin && `GSTIN ${site.legal.gstin}`, site.legal.address].filter(Boolean);
  return (
    <footer className="ts-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo />
            <p>Security testing for web apps, APIs and AI applications. We test only with your written permission.</p>
            <div className="footer-contact">
              <a href={`tel:${site.phoneE164}`}><Icon name="phone" size={16} /> {site.phoneDisplay}</a>
              <a href={`mailto:${site.email}`}><Icon name="mail" size={16} /> {site.email}</a>
              <a href={site.founder.linkedin} target="_blank" rel="noopener"><Icon name="linkedin" size={16} /> LinkedIn</a>
            </div>
          </div>
          {cols.map((c) => (
            <div className="footer-col" key={c.title}>
              <h3>{c.title}</h3>
              <ul>
                {c.links.map(([href, label]) => (
                  <li key={href + label}><Link href={href}>{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.legal.entity || site.name}. All rights reserved.{ids.length > 0 && ` · ${ids.join(' · ')}`}</span>
          <span className="status"><span className="dot pulse" /> Testing only with written authorisation</span>
        </div>
      </div>
    </footer>
  );
}
