import { LegalPage } from '@/components/revamp/legal-page';
import { LEGAL } from '@/lib/legal';

export const metadata = { title: 'Refund Policy | Aeroin EduTech' };

export default function RefundPage() {
  return <LegalPage kind="refund" document={LEGAL.refund} />;
}
