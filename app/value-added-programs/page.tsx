import { OfferingPage } from '@/components/revamp/offering-page';
import { VALUE_ADDED_PROGRAMS } from '@/lib/offerings';

export const metadata = {
  title: 'Value Added Programs | Aeroin EduTech',
  description:
    'Short-term technical value added programs in aerospace design, CubeSat technology, rocket propulsion and UAV technology.',
};

export default function ValueAddedProgramsPage() {
  return <OfferingPage data={VALUE_ADDED_PROGRAMS} />;
}
