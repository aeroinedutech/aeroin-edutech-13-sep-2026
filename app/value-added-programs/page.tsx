import { OfferingPage } from '@/components/revamp/offering-page';
import { VALUE_ADDED_PROGRAMS } from '@/lib/offerings';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Value Added Programs | Aeroin EduTech',
  description:
    'Short-term technical value added programs in aerospace design, CubeSat technology, rocket propulsion and UAV technology.',
  path: '/value-added-programs',
  keywords: [
    'aerospace engineering training',
    'CubeSat',
    'rocketry workshops',
    'drone and UAV training',
  ],
});

export default function ValueAddedProgramsPage() {
  return <OfferingPage data={VALUE_ADDED_PROGRAMS} />;
}
