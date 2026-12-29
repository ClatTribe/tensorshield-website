// A terminal that replays a real session once: what we typed, the raw replies and our own short notes. No window around it.
// Every command and reply comes from ../sample_report_test (session.txt and recorded_ai_run.json). Never invent one.
import ConsoleAnimator from './ConsoleAnimator';
import './Console.css';

// cmd: typed in a shell. ask: typed to the AI. out: raw reply. bad: a reply we should never get. good: the reply after the fix. note: our comment.
export type Line = { k: 'cmd' | 'ask' | 'out' | 'bad' | 'good' | 'note'; m: string };
const lead = { cmd: '$ ', ask: '> ', note: '# ', out: '', bad: '', good: '' };

export default function Console({ lines, label }: { lines: Line[]; label: string }) {
  return (
    <div className="ts-console mono" role="group" aria-label={label} data-llms-skip="">
      <div data-console>
        {lines.map((l, i) => <div className={`ln ${l.k}`} key={i}><span>{lead[l.k]}{l.m}</span></div>)}
        <div className="ln cursor-ln" aria-hidden="true">$ <span className="cursor" /></div>
      </div>
      <ConsoleAnimator />
    </div>
  );
}
