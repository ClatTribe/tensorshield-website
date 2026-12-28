'use client';
// Works out the CERT-In risk tier from the eight factors in section 5.3 and the scores in section 5.4 of the guidelines (version of 4 November 2026).
import { useState } from 'react';

const factors: [string, string[]][] = [
  ['How bad is a wrong or unsafe answer?', ['Hardly matters', 'Limited, and you can recover', 'Serious money, safety or service harm', 'Widespread, or cannot be undone']],
  ['What can the AI do by itself?', ['Only gives advice', 'Suggests, and a person does it', 'Starts important actions', 'Plans and carries out important actions alone']],
  ['What data does it use?', ['Public', 'Internal or personal', 'Sensitive, financial or health', 'Biometric, classified or critical infrastructure']],
  ['How widely is it used?', ['A few people inside', 'Limited outside use', 'Many customers, often', 'A whole population or critical sector']],
  ['How easily can you undo a mistake?', ['Easily', 'With some effort', 'Hard, costly or urgent', 'Perhaps never']],
  ['How important is the job it supports?', ['Not critical', 'An important business job', 'A core or regulated job', 'Critical infrastructure or safety']],
  ['Who can reach it?', ['Only people inside', 'Outsiders you control', 'Anyone on the internet', 'People are actively attacking it']],
  ['How hard is it to explain what it does?', ['Simple and clear', 'Some moving parts', 'Complex, or partly hidden', 'Mostly a black box']],
];
const tiers: [number, string, string][] = [
  [12, 'Tier 1 (Low)', 'At least a self-assessment or basic internal review, with written evidence.'],
  [19, 'Tier 2 (Moderate)', 'A documented internal audit, plus an independent audit by a CERT-In empanelled organisation at least once a year.'],
  [26, 'Tier 3 (High)', 'Periodic independent audits by a CERT-In empanelled organisation, more often after big changes or incidents.'],
  [32, 'Tier 4 (Critical)', 'An independent audit by a CERT-In empanelled organisation, with continuous monitoring.'],
];

export default function TierCalculator() {
  const [picks, setPicks] = useState<(number | null)[]>(factors.map(() => null));
  const left = picks.filter((p) => p === null).length;
  const score = picks.reduce<number>((a, b) => a + (b ?? 0), 0);
  const tier = tiers.find(([max]) => score <= max)!;
  return (
    <div className="tier-calc card" data-llms-skip="">
      {factors.map(([q, options], i) => (
        <label key={q}>
          <span>{q}</span>
          <select value={picks[i] ?? ''} onChange={(e) => setPicks(picks.map((p, n) => (n === i ? Number(e.target.value) || null : p)))}>
            <option value="">Choose one</option>
            {options.map((o, n) => <option value={n + 1} key={o}>{n + 1}. {o}</option>)}
          </select>
        </label>
      ))}
      <p className="tier-out" role="status">
        {left ? `${left} of 8 left to answer.` : <><strong>{score} points: {tier[1]}.</strong> {tier[2]}</>}
      </p>
      <p className="tier-note">An unofficial aid in our own shortened words. Nothing you choose leaves this page. Use the original document for a real assessment.</p>
    </div>
  );
}
