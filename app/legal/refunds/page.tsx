import LegalShell from '@/components/LegalShell';
import { site } from '@/lib/site';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Cancellation & Refund Policy',
  description: 'Cancellation, refund and delivery terms for TensorShield security testing and agent control.',
  path: '/legal/refunds',
});

export default function Refunds() {
  return (
    <LegalShell title="Cancellation & Refund Policy" path="/legal/refunds">
      <p>These terms apply unless your written agreement with us says something different. If you bought a service from us earlier, the terms you agreed to then still apply to it.</p>

      <h2>Cancelling</h2>
      <ul>
        <li>You may cancel for a full refund before testing or setup work begins.</li>
        <li>If you reschedule at least 5 business days before the agreed start, there is no charge.</li>
        <li>Once work has begun, fees are non-refundable, but we will always deliver the work completed.</li>
      </ul>

      <h2>Delivery</h2>
      <p>Everything we deliver is digital. Delivery dates are set out in your written agreement. Nothing is shipped physically.</p>

      <h2>How to cancel or request a refund</h2>
      <p>Email <a href={`mailto:${site.email}?subject=Cancellation%20request`}>{site.email}</a> or call {site.phoneDisplay}. Approved refunds are processed to the original payment method within 7–10 business days.</p>
    </LegalShell>
  );
}
