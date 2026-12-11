import { Suspense } from 'react';
import { ProgramsClient } from './programs-client';

export const metadata = {
  title: 'Space Technology Programs | Aeroin EduTech',
  description:
    'Explore industry-focused programs in Space Technology, Aerospace, AI, Robotics, Satellites and more with Aeroin EduTech.',
};

export default function ProgramsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F5F6F2]" />}>
      <ProgramsClient />
    </Suspense>
  );
}
