import Link from 'next/link';
import Icon from './Icon';
import { guides, guidePath, type Guide } from '@/lib/guides';
import '@/app/guides/guides.css';

export default function GuideLinks({ items = guides }: { items?: Guide[] }) {
  return (
    <ul className="guide-links">
      {items.map((g) => <li key={g.slug}><Link href={guidePath(g.slug)}><span>{g.short}</span><Icon name="arrow" size={18} /></Link></li>)}
    </ul>
  );
}
