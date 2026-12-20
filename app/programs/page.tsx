import { Suspense } from 'react';
import { ProgramsClient } from './programs-client';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Space Technology Programs | Aeroin EduTech',
  description:
    'Explore industry-focused programs in Rocket Propulsion, CubeSat Technology, Satellite Systems, Space Robotics, Drones & UAVs and more with Aeroin EduTech.',
  path: '/programs',
  keywords: [
    'aerospace engineering training',
    'space technology education',
    'rocketry workshops',
    'drone and UAV training',
    'CubeSat',
    'space robotics',
  ],
});

export default function ProgramsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F5F6F2]" />}>
      <ProgramsClient />
    </Suspense>
  );
}
