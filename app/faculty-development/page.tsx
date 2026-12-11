import { OfferingPage } from '@/components/revamp/offering-page';
import { FACULTY_DEVELOPMENT } from '@/lib/offerings';

export const metadata = {
  title: 'Faculty Development Programs | Aeroin EduTech',
  description:
    'Faculty development programs equipping educators with practical aerospace, space technology and modern technical education skills.',
};

export default function FacultyDevelopmentPage() {
  return <OfferingPage data={FACULTY_DEVELOPMENT} />;
}
