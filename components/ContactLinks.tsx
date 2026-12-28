'use client';
// WhatsApp and email in one tap. A plain mailto link does nothing on computers without an email app,
// so on those the email button offers Gmail, Outlook, the email app, or copying the address.
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import Icon from './Icon';
import { site } from '@/lib/site';
import './ContactLinks.css';

const waText = 'Hi TensorShield, I would like my AI app tested. Here is what it does: ';
const subject = 'I would like my AI app tested';
const body = 'Link to our app: \nWhat it does: \nWhen we need this done: \n';
const e = encodeURIComponent;
export const waHref = `${site.whatsapp}?text=${e(waText)}`;
const mailto = `mailto:${site.email}?subject=${e(subject)}&body=${e(body)}`;
const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${e(site.email)}&su=${e(subject)}&body=${e(body)}`;
const outlook = `https://outlook.office.com/mail/deeplink/compose?to=${e(site.email)}&subject=${e(subject)}&body=${e(body)}`;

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

export function EmailChoices() {
  return (
    <div className="em-choices">
      <a href={gmail} target="_blank" rel="noopener">Gmail</a>
      <a href={outlook} target="_blank" rel="noopener">Outlook</a>
      <a href={mailto}>Email app</a>
      <CopyEmail />
    </div>
  );
}

export function WhatsAppButton({ label = 'WhatsApp us', className = 'btn btn-primary' }: { label?: string; className?: string }) {
  return <a href={waHref} className={className} target="_blank" rel="noopener"><Icon name="whatsapp" /> {label}</a>;
}

export function EmailButton({ className = 'btn btn-ghost' }: { className?: string }) {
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
      {open && <span className="em-pop"><strong>{site.email}</strong><EmailChoices /></span>}
    </span>
  );
}

export function QuickBar() {
  return (
    <div className="quick-bar" role="group" aria-label="Contact us" data-llms-skip="">
      <a href={waHref} target="_blank" rel="noopener" className="btn btn-primary"><Icon name="whatsapp" /> WhatsApp</a>
      <a href={mailto} className="btn btn-ghost"><Icon name="mail" /> Email</a>
    </div>
  );
}
