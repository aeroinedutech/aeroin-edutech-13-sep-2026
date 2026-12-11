import { OfferingPage } from '@/components/revamp/offering-page';
import { BOOT_CAMPS } from '@/lib/offerings';

export const metadata = {
  title: 'Aerospace & Space Technology Boot Camps | Aeroin EduTech',
  description:
    'Intensive, hands-on aerospace and space technology boot camps for school and college students. Explore rocketry, drones, CubeSats, robotics and AI.',
};

export default function BootCampsPage() {
  return <OfferingPage data={BOOT_CAMPS} />;
}
