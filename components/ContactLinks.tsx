'use client';
// WhatsApp and email in one tap. A plain mailto link does nothing on computers without an email app,
// so on those the email button offers Gmail, Outlook, the email app, or copying the address.
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import Icon from './Icon';
import { site } from '@/lib/site';
import './ContactLinks.css';

// Two kinds of message: an owner who wants a test, and a hacker who wants to join.
export type Kind = 'test' | 'join';
const text = {
  test: { wa: 'Hi TensorShield, I would like my AI app tested. Here is what it does: ', subject: 'I would like my AI app tested', body: 'Link to our app: \nWhat it does: \nWhen we need this done: \n' },
  join: { wa: 'Hi TensorShield, I would like to join as an ethical hacker. Here is a link to my work: ', subject: 'I would like to join as an ethical hacker', body: 'A link to my work: \nWhat I like to test: \nWhere I am and when I am free: \n' },
};
const e = encodeURIComponent;
const links = (kind: Kind) => {
  const { wa, subject, body } = text[kind];
  return {
    wa: `${site.whatsapp}?text=${e(wa)}`,
    mailto: `mailto:${site.email}?subject=${e(subject)}&body=${e(body)}`,
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${e(site.email)}&su=${e(subject)}&body=${e(body)}`,
    outlook: `https://outlook.office.com/mail/deeplink/compose?to=${e(site.email)}&subject=${e(subject)}&body=${e(body)}`,
  };
};
export const waHref = links('test').wa;

function CopyEmail() {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(site.email); } catch {
      const t = document.createElement('textarea');
      t.value = site.email; document.body.append(t); t.select(); document.execCommand('copy'); t.remove();
    }
    setDone(true);
    setTimeout(() => setDone(false), 2500);
  };
  return <button type="button" onClick={copy} aria-live="polite">{done ? 'Address copied' : 'Copy address'}</button>;
}

export function EmailChoices({ kind = 'test' }: { kind?: Kind }) {
  const { gmail, outlook, mailto } = links(kind);
  return (
    <div className="em-choices">
      <a href={gmail} target="_blank" rel="noopener">Gmail</a>
      <a href={outlook} target="_blank" rel="noopener">Outlook</a>
      <a href={mailto}>Email app</a>
      <CopyEmail />
    </div>
  );
}

export function WhatsAppButton({ label = 'WhatsApp us', className = 'btn btn-primary', kind = 'test' }: { label?: string; className?: string; kind?: Kind }) {
  return <a href={links(kind).wa} className={className} target="_blank" rel="noopener"><Icon name="whatsapp" /> {label}</a>;
}

export function EmailButton({ className = 'btn btn-ghost', kind = 'test' }: { className?: string; kind?: Kind }) {
  const { mailto } = links(kind);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!open) return;
    const off = (ev: Event) => { if (!box.current?.contains(ev.target as Node)) setOpen(false); };
    const esc = (ev: KeyboardEvent) => { if (ev.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', off);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', off); document.removeEventListener('keydown', esc); };
  }, [open]);
  const onClick = (ev: MouseEvent) => {
    if (window.matchMedia('(pointer: coarse)').matches) return; // phones open their email app directly
    ev.preventDefault();
    setOpen((v) => !v);
  };
  return (
    <span className="em-wrap" ref={box}>
      <a href={mailto} className={className} onClick={onClick} aria-expanded={open}><Icon name="mail" /> Email us</a>
      {open && <span className="em-pop"><strong>{site.email}</strong><EmailChoices kind={kind} /></span>}
    </span>
  );
}

export function QuickBar({ kind = 'test' }: { kind?: Kind }) {
  const { wa, mailto } = links(kind);
  return (
    <div className="quick-bar" role="group" aria-label="Contact us" data-llms-skip="">
      <a href={wa} target="_blank" rel="noopener" className="btn btn-primary"><Icon name="whatsapp" /> WhatsApp</a>
      <a href={mailto} className="btn btn-ghost"><Icon name="mail" /> Email</a>
    </div>
  );
}
