import { OfferingPage } from '@/components/revamp/offering-page';
import { SPACE_LAB } from '@/lib/offerings';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Space Lab Setup for Schools & Colleges | Aeroin EduTech',
  description:
    'Customized space lab setup solutions for schools and colleges, including CubeSat, rocketry, UAV, robotics and ground station kits.',
  path: '/space-lab',
  keywords: [
    'space lab',
    'space science programs',
    'STEM education',
    'aerospace education',
  ],
});

export default function SpaceLabPage() {
  return <OfferingPage data={SPACE_LAB} />;
}
