import { OfferingPage } from '@/components/revamp/offering-page';
import { IDEATION_WORKSHOPS } from '@/lib/offerings';

export const metadata = {
  title: 'Aerospace & Space Technology Ideation Workshops | Aeroin EduTech',
  description:
    'Ideation workshops that help students and institutions transform innovative ideas into structured technical concepts, projects and solutions.',
};

export default function IdeationWorkshopsPage() {
  return <OfferingPage data={IDEATION_WORKSHOPS} />;
}
