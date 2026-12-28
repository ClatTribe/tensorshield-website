// How we work, as a ring of six steps.
// Pure CSS animation: the sweep, travelling dot, node highlights and step list all run on one 9s cycle so they stay in sync.
import Icon from './Icon';
import './ContinuousLoop.css';

const R = 150;
const pos = (i: number) => {
  const a = ((-90 + i * 60) * Math.PI) / 180;
  return { left: `${((200 + R * Math.cos(a)) / 400) * 100}%`, top: `${((200 + R * Math.sin(a)) / 400) * 100}%` };
};

type Step = { icon: string; t: string; d: string };

export function LoopSteps({ steps }: { steps: Step[] }) {
  return (
    <ol className="ts-loop-steps">
      {steps.map((s, i) => (
        <li key={s.t} style={{ animationDelay: `${i * 1.5}s` }}>
          <span className="n mono">0{i + 1}</span>
          <span><strong>{s.t}.</strong> {s.d}</span>
        </li>
      ))}
    </ol>
  );
}

export default function ContinuousLoop({ steps, kicker, title, sub }: { steps: Step[]; kicker: string; title: string; sub: string }) {
  return (
    <div className="ts-loop" role="img" aria-label={`Steps in order: ${steps.map((s) => s.t).join(', ')}`}>
      <div className="sweep" aria-hidden="true" />
      <svg viewBox="0 0 400 400" aria-hidden="true">
        <circle cx="200" cy="200" r={R + 26} fill="none" stroke="rgba(255,255,255,0.05)" />
        <circle cx="200" cy="200" r={R} fill="none" stroke="rgba(195,255,79,0.22)" strokeWidth="1.5" strokeDasharray="3 7" />
        <circle cx="200" cy="200" r={R - 26} fill="none" stroke="rgba(255,255,255,0.05)" />
      </svg>
      <div className="orbit" aria-hidden="true"><i /></div>
      {steps.map((s, i) => (
        <div className="node" key={s.t} style={{ ...pos(i), animationDelay: `${i * 1.5}s` }}>
          <Icon name={s.icon} size={16} />
          <span>{s.t}</span>
        </div>
      ))}
      <div className="center">
        <span className="mono dim">{kicker}</span>
        <strong>{title}</strong>
        <span className="sub">{sub}</span>
      </div>
    </div>
  );
}
