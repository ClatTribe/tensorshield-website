import Link from 'next/link';
import Icon from '@/components/Icon';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="pg-404">
      <div className="container rel">
        <p className="mono code">Page not found</p>
        <h1>We can’t find that page.</h1>
        <p className="muted">It may have moved. Everything we offer is on our home page.</p>
        <div className="row">
          <Link href="/" className="btn btn-primary">Back to home <Icon name="arrow" /></Link>
          <Link href="/#contact" className="btn btn-ghost">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
