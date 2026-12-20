import { OfferingPage } from '@/components/revamp/offering-page';
import { BOOT_CAMPS } from '@/lib/offerings';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Aerospace & Space Technology Boot Camps | Aeroin EduTech',
  description:
    'Intensive, hands-on aerospace and space technology boot camps for school and college students. Explore rocketry, drones, CubeSats, robotics and AI.',
  path: '/boot-camps',
  keywords: [
    'rocketry workshops',
    'drone and UAV training',
    'aerospace education',
    'space technology education',
    'STEM education',
  ],
});

export default function BootCampsPage() {
  return <OfferingPage data={BOOT_CAMPS} />;
}
