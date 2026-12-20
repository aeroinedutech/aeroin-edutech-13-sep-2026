import { Hero } from '@/components/revamp/hero';
import { DomainTicker } from '@/components/revamp/domain-ticker';
import AeroinLearningPath from '@/components/revamp/AeroinLearningPath';
import AeroinWhy from '@/components/revamp/AeroinWhy';
import { Ecosystem } from '@/components/revamp/ecosystem';
import { WhatWeOffer } from '@/components/revamp/what-we-offer';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Aeroin EduTech | Space Technology & Aerospace Education',
  description:
    'Learn space technology by building it. Aeroin EduTech is an ISRO Registered Space Tutor offering aerospace, rocketry, drone and UAV training and space science programs.',
  path: '/',
  keywords: [
    'aerospace education',
    'space technology education',
    'aerospace engineering training',
    'STEM education',
    'rocketry workshops',
    'drone and UAV training',
    'space science programs',
  ],
});

export default function HomePage() {
  return (
    <div data-testid="home-page">
      <Hero />
      <DomainTicker />
      <WhatWeOffer />
      <AeroinLearningPath />
      <AeroinWhy />
      <Ecosystem />
    </div>
  );
}
