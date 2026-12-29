'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import Icon from './Icon';
import { cx } from '@/lib/cx';
import './Nav.css';

// Sections of the landing page. From a legal page the same links lead back to it.
const links = [
  { id: 'risks', label: 'Is this for you?' },
  { id: 'services', label: 'How it works' },
  { id: 'control', label: 'Agent control' },
  { id: 'report', label: 'Sample report' },
  { id: 'clients', label: 'Who we help' },
];
// Pages of their own, for people who are not buying a test.
const pages = [{ href: '/ethical-hackers', label: 'For hackers' }];

export default function Nav() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const to = (id: string) => (path === '/' ? `#${id}` : `/#${id}`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => setOpen(false), [path]);

  return (
    <header className={cx('ts-nav', { scrolled: scrolled || open })}>
      <div className="container nav-inner">
        <Link href="/" className="nav-logo" aria-label="TensorShield home">
          <Logo />
        </Link>

        <nav className="nav-links" aria-label="Primary">
          {links.map((l) => <a href={to(l.id)} key={l.id} className="nav-link">{l.label}</a>)}
          {pages.map((p) => <Link href={p.href} key={p.href} className={cx('nav-link', { active: path === p.href })} aria-current={path === p.href ? 'page' : undefined}>{p.label}</Link>)}
        </nav>

        <div className="nav-cta">
          <a href={to('contact')} className="btn btn-ghost btn-sm">Contact us</a>
          <button className="burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <Icon name={open ? 'x' : 'menu'} size={22} />
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile">
          <div className="container">
            {links.map((l) => <a href={to(l.id)} key={l.id} onClick={() => setOpen(false)}>{l.label}</a>)}
            {pages.map((p) => <Link href={p.href} key={p.href} onClick={() => setOpen(false)}>{p.label}</Link>)}
            <a href={to('contact')} className="btn btn-primary btn-block" onClick={() => setOpen(false)}>Contact us</a>
          </div>
        </div>
      )}
    </header>
  );
}
