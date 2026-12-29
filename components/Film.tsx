'use client';
// Our short film. Nothing but the cover loads until someone presses play. New cut: see scripts/film.mjs.
import { useState } from 'react';
import './Film.css';

export default function Film() {
  const [on, setOn] = useState(false);
  return (
    <div className="film">
      {on ? (
        <video src="/film/he-asked-nicely.mp4" poster="/film/he-asked-nicely.webp" controls autoPlay playsInline>
          <track kind="captions" src="/film/he-asked-nicely.vtt" srcLang="en" label="English" />
        </video>
      ) : (
        <button type="button" onClick={() => setOn(true)} aria-label="Play the film He asked nicely">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/film/he-asked-nicely.webp" width={720} height={1280} alt="" loading="lazy" />
          <span className="film-play"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z" /></svg> Play</span>
        </button>
      )}
    </div>
  );
}
