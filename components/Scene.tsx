'use client';
// The top of the hackers page, set like a film frame: words in the dark, one silent moving picture beside them.
// Someone gets up and faces the window, once. The still shows at once. The clip loads after the page is ready, never for people who ask for less motion or less data.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import './Scene.css';

export default function Scene({ children }: { children: ReactNode }) {
  const video = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  const [paused, setPaused] = useState(false);
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const start = () => setOn(true);
    if (document.readyState === 'complete') { start(); return; }
    window.addEventListener('load', start, { once: true });
    return () => window.removeEventListener('load', start);
  }, []);

  // Rest while out of sight, and whenever the visitor has pressed pause.
  useEffect(() => {
    const v = video.current;
    if (!v || ended) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !paused) v.play().catch(() => {}); else v.pause(); });
    io.observe(v);
    return () => io.disconnect();
  }, [on, paused, ended]);

  return (
    <section className="scene">
      <div className="scene-pic" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/scenes/window.webp" width={900} height={1600} alt="" fetchPriority="high" />
        {on && <video ref={video} src="/scenes/window.mp4" muted playsInline onEnded={() => setEnded(true)} />}
      </div>
      <div className="container scene-words">{children}</div>
      {on && !ended && (
        <button type="button" className="scene-pause" onClick={() => setPaused((p) => !p)} aria-label={paused ? 'Play background video' : 'Pause background video'}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><path d={paused ? 'M2 0v14l11-7z' : 'M2 1h3v12H2zM9 1h3v12H9z'} /></svg>
        </button>
      )}
    </section>
  );
}
