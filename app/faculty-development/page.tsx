import { OfferingPage } from '@/components/revamp/offering-page';
import { FACULTY_DEVELOPMENT } from '@/lib/offerings';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Faculty Development Programs | Aeroin EduTech',
  description:
    'Faculty development programs equipping educators with practical aerospace, space technology and modern technical education skills.',
  path: '/faculty-development',
  keywords: [
    'faculty development program',
    'aerospace education',
    'STEM education',
    'space technology education',
  ],
});

export default function FacultyDevelopmentPage() {
  return <OfferingPage data={FACULTY_DEVELOPMENT} />;
}
