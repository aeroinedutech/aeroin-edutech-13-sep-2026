import type { Metadata } from 'next';
import AboutHero from '@/components/about/AboutHero';
import OriginStory from '@/components/about/OriginStory';
import FoundersSection from '@/components/about/FoundersSection';
import MissionVision from '@/components/about/MissionVision';
import Promises from '@/components/about/Promises';
import NumbersRow from '@/components/about/NumbersRow';
import WorkshopsAndEvents from '@/components/about/WorkshopsAndEvents';
import TrustStrip from '@/components/about/TrustStrip';
import Difference from '@/components/about/Difference';
import '@/components/about/about-page.css';

export const metadata: Metadata = {
  title: 'About Aeroin EduTech | Space Technology Education in Chennai',
  description: 'Meet Aeroin EduTech, the education arm of The Aeroin Group in Chennai. Explore our people, aerospace programs, workshops, and vision for space education.',
};

export default function AboutPage() {
  return (
    <div className="ab-page">
      <AboutHero />
      <TrustStrip />
      <OriginStory />
      <Difference />
      <FoundersSection />
      <MissionVision />
      <Promises />
      <NumbersRow />
      <WorkshopsAndEvents />
    </div>
  );
}
