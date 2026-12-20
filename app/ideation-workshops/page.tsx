import { OfferingPage } from '@/components/revamp/offering-page';
import { IDEATION_WORKSHOPS } from '@/lib/offerings';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Aerospace & Space Technology Ideation Workshops | Aeroin EduTech',
  description:
    'Ideation workshops that help students and institutions transform innovative ideas into structured technical concepts, projects and solutions.',
  path: '/ideation-workshops',
  keywords: [
    'ideation workshops',
    'aerospace education',
    'space science programs',
    'STEM education',
  ],
});

export default function IdeationWorkshopsPage() {
  return <OfferingPage data={IDEATION_WORKSHOPS} />;
}
