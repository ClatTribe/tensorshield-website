'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import Icon from './Icon';
import { cx } from '@/lib/cx';
import { site } from '@/lib/site';
import './Nav.css';

// Sections of the landing page. From a legal page the same links lead back to it.
const links = [
  { id: 'risks', label: 'Is this for you?' },
  { id: 'services', label: 'How it works' },
  { id: 'control', label: 'Agent control' },
  { id: 'report', label: 'Sample report' },
  { id: 'clients', label: 'Who we help' },
];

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
    <>
    {site.news.text && (
      <a className="ts-announce" href={to(site.news.section)}>
        <span className="chip-new">{site.news.tag}</span>
        <span>{site.news.text}</span>
        <Icon name="arrow" size={14} />
      </a>
    )}
    <header className={cx('ts-nav', { scrolled: scrolled || open })}>
      <div className="container nav-inner">
        <Link href="/" className="nav-logo" aria-label="TensorShield home">
          <Logo />
        </Link>

        <nav className="nav-links" aria-label="Primary">
          {links.map((l) => <a href={to(l.id)} key={l.id} className="nav-link">{l.label}</a>)}
        </nav>

        <div className="nav-cta">
          <a href={to('contact')} className="btn btn-primary btn-sm">Contact us</a>
          <button className="burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <Icon name={open ? 'x' : 'menu'} size={22} />
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile">
          <div className="container">
            {links.map((l) => <a href={to(l.id)} key={l.id} onClick={() => setOpen(false)}>{l.label}</a>)}
            <a href={to('contact')} className="btn btn-primary btn-block" onClick={() => setOpen(false)}>Contact us</a>
          </div>
        </div>
      )}
    </header>
    </>
  );
}
