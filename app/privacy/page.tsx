import { LegalPage } from '@/components/revamp/legal-page';
import { LEGAL } from '@/lib/legal';

export const metadata = { title: 'Privacy Policy | Aeroin EduTech' };

export default function PrivacyPage() {
  return <LegalPage kind="privacy" document={LEGAL.privacy} />;
}
