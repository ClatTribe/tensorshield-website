// One quiet line under the hero buttons (the hackers page passes its own words): who is behind this and where they worked before. No box, no job titles.
// Facts come from the founder's LinkedIn and resume.
import type { ReactNode } from 'react';
import { site } from '@/lib/site';
import './FounderStrip.css';

export default function FounderStrip({ children }: { children?: ReactNode }) {
  return (
    <a className="fp" href={site.founder.linkedin} target="_blank" rel="noopener">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/ashish.jpg" width={36} height={36} alt="" />
      <span>{children ?? <>By <b>{site.founder.name}</b>. Before this: Google Cloud security, Gemini, Intel Security.</>}</span>
    </a>
  );
}
