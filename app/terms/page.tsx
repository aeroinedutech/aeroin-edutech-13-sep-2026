import { LegalPage } from '@/components/revamp/legal-page';
import { LEGAL } from '@/lib/legal';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Terms & Conditions | Aeroin EduTech',
  description:
    'Terms and conditions for using the Aeroin EduTech website and enrolling in our aerospace and space technology programs.',
  path: '/terms',
});

export default function TermsPage() {
  return <LegalPage kind="terms" document={LEGAL.terms} />;
}
