// Hero visual: an illustrative, looping agent run. Content is server-rendered; ConsoleAnimator replays it line by line.
import type { ReactNode } from 'react';
import ConsoleAnimator from './ConsoleAnimator';
import './Console.css';

export type Line = { t: string; c: 'cyan' | 'lime' | 'crit' | 'dim'; m: string };

export default function Console({ lines, title, status, label, foot }: { lines: Line[]; title: string; status: string; label: string; foot: ReactNode }) {
  return (
    <div className="ts-console" role="group" aria-label={label}>
      <div className="console-bar">
        <span className="lights"><i /><i /><i /></span>
        <span className="mono console-title">{title}</span>
        <span className="live"><span className="dot pulse" /> {status}</span>
      </div>
      <div className="console-body mono" data-console>
        {lines.map((l, i) => (
          <div className="ln" key={i}>
            <span className={`tag ${l.c}`}>[{l.t}]</span> <span className="msg">{l.m}</span>
          </div>
        ))}
        <div className="ln cursor-ln"><span className="tag lime">$</span> <span className="cursor" /></div>
      </div>
      <div className="console-foot">
        {foot}
      </div>
      <ConsoleAnimator />
    </div>
  );
}
