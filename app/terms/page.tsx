import { LegalPage } from '@/components/revamp/legal-page';
import { LEGAL } from '@/lib/legal';

export const metadata = { title: 'Terms & Conditions | Aeroin EduTech' };

export default function TermsPage() {
  return <LegalPage kind="terms" document={LEGAL.terms} />;
}
