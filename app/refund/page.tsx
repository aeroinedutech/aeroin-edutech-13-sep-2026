import { LegalPage } from '@/components/revamp/legal-page';
import { LEGAL } from '@/lib/legal';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Refund Policy | Aeroin EduTech',
  description:
    'Refund and cancellation policy for payments made to Aeroin EduTech through Razorpay, including eligibility and how to request a refund.',
  path: '/refund',
});

export default function RefundPage() {
  return <LegalPage kind="refund" document={LEGAL.refund} />;
}
