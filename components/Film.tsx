'use client';
// Our short film. The player is always in the page, so search engines can find it, but only the cover loads until someone presses play.
// New cut: see scripts/film.mjs, and update the film's facts (length, words) in app/page.tsx.
import { useRef, useState } from 'react';
import './Film.css';

export default function Film() {
  const [on, setOn] = useState(false);
  const film = useRef<HTMLVideoElement>(null);
  const play = () => { setOn(true); void film.current?.play(); };
  return (
    <div className={on ? 'film on' : 'film'}>
      <video ref={film} src="/film/he-asked-nicely.mp4" poster="/film/he-asked-nicely.webp" width={720} height={1280} preload="none" controls={on} playsInline title="He asked nicely, a short film by TensorShield">
        <track kind="captions" src="/film/he-asked-nicely.vtt" srcLang="en" label="English" />
      </video>
      {!on && (
        <button type="button" onClick={play} aria-label="Play the film He asked nicely" data-llms-skip>
          <span className="film-play"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z" /></svg> Play</span>
        </button>
      )}
    </div>
  );
}
