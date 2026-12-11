import { OfferingPage } from '@/components/revamp/offering-page';
import { SPACE_LAB } from '@/lib/offerings';

export const metadata = {
  title: 'Space Lab Setup for Schools & Colleges | Aeroin EduTech',
  description:
    'Customized space lab setup solutions for schools and colleges, including CubeSat, rocketry, UAV, robotics and ground station kits.',
};

export default function SpaceLabPage() {
  return <OfferingPage data={SPACE_LAB} />;
}
