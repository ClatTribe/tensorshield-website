// Agent control, shown: each request from the AI travels to the rules, then passes, waits for a person, or stops.
// Pure CSS animation. All rows share one 10s cycle, so one request moves at a time. Decisions are always readable.
import './RuleGate.css';

const rows = [
  { a: 'Reply to a customer', k: 'pass', v: 'Allowed' },
  { a: 'Change a delivery address', k: 'wait', v: 'Needs approval' },
  { a: 'Delete a customer account', k: 'wait', v: 'Needs approval' },
  { a: 'Email the full customer list', k: 'stop', v: 'Blocked' },
];

export default function RuleGate() {
  return (
    <div className="ts-gate" role="table" aria-label="Sample rules for an order assistant">
      <div className="tg-head mono" role="row">
        <span role="columnheader">Your AI wants to</span><span className="tg-mid" role="columnheader">Your rules</span><span role="columnheader">Decision</span>
      </div>
      {rows.map((r, i) => (
        <div className={`tg-row ${r.k}`} role="row" key={r.a} style={{ ['--d' as string]: `${i * 2.5}s` }}>
          <span className="tg-act" role="cell">{r.a}</span>
          <span className="tg-track" role="presentation"><b /><i /></span>
          <span className="tg-out" role="cell">{r.v}</span>
        </div>
      ))}
      <p className="tg-foot"><span className="mono">Record</span> Every request and decision is saved with its time.</p>
    </div>
  );
}
