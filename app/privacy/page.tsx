import { LegalPage } from '@/components/revamp/legal-page';
import { LEGAL } from '@/lib/legal';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Privacy Policy | Aeroin EduTech',
  description:
    'How Aeroin EduTech handles information on this website: no persistent student records, payments processed by Razorpay, and how to reach us about privacy.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return <LegalPage kind="privacy" document={LEGAL.privacy} />;
}
