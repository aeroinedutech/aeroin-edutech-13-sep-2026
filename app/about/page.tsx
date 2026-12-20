import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import AboutHero from '@/components/about/AboutHero';
import OriginStory from '@/components/about/OriginStory';
import WhatWeTeach from '@/components/about/WhatWeTeach';
import WhoWeServe from '@/components/about/WhoWeServe';
import HowWeTeach from '@/components/about/HowWeTeach';
import ProgramsOpportunities from '@/components/about/ProgramsOpportunities';
import Difference from '@/components/about/Difference';
import FoundersSection from '@/components/about/FoundersSection';
import MissionVision from '@/components/about/MissionVision';
import Promises from '@/components/about/Promises';
import NumbersRow from '@/components/about/NumbersRow';
import WorkshopsAndEvents from '@/components/about/WorkshopsAndEvents';
import '@/components/about/about-page.css';

export const metadata: Metadata = pageMetadata({
  title: 'About Aeroin EduTech | Space Technology Education in Chennai',
  description:
    'Meet Aeroin EduTech, the education arm of The Aeroin Group in Chennai. Explore our people, aerospace programs, workshops, and vision for space education.',
  path: '/about',
  keywords: [
    'aerospace education',
    'space technology education',
    'STEM education',
    'Aeroin EduTech Chennai',
  ],
});

export default function AboutPage() {
  return (
    <div className="ab-page">
      <AboutHero />
      <OriginStory />
      <WhatWeTeach />
      <WhoWeServe />
      <HowWeTeach />
      <ProgramsOpportunities />
      <Difference />
      <FoundersSection />
      <MissionVision />
      <Promises />
      <NumbersRow />
      <WorkshopsAndEvents />
    </div>
  );
}
