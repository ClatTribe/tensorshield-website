'use client';
// Plays the terminal once, when it comes into view, then leaves it alone.
import { useEffect } from 'react';

const wait = (el: Element) => (el.matches('.cmd, .ask') ? 1050 : el.matches('.note') ? 900 : 420);

export default function ConsoleAnimator() {
  useEffect(() => {
    const body = document.querySelector<HTMLElement>('[data-console]');
    if (!body || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lines = Array.from(body.querySelectorAll<HTMLElement>('.ln:not(.cursor-ln)'));
    let timer: ReturnType<typeof setTimeout>;
    body.classList.add('js-typing');
    const step = (i: number) => {
      if (i >= lines.length) return;
      lines[i].classList.add('show');
      timer = setTimeout(() => step(i + 1), wait(lines[i]));
    };
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      timer = setTimeout(() => step(0), 400);
    }, { threshold: 0.15 });
    seen.observe(body);
    return () => {
      seen.disconnect();
      clearTimeout(timer);
      body.classList.remove('js-typing');
      lines.forEach((l) => l.classList.remove('show'));
    };
  }, []);
  return null;
}
