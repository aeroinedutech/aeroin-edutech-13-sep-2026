import { Hero } from '@/components/revamp/hero';
import {
  Audience,
  DomainsMarquee,
  HowItWorks,
  LearningPaths,
  Offerings,
  ProgramSection,
  ResearchBand,
  Stats,
  Why,
} from '@/components/revamp/home-sections';
import { Ecosystem } from '@/components/revamp/ecosystem';
import { FinalCta } from '@/components/revamp/final-cta';

export default function HomePage() {
  return (
    <div data-testid="home-page">
      <Hero />
      <DomainsMarquee />
      <Offerings />
      <LearningPaths />
      <ProgramSection
        index="03"
        eyebrow="For College Students & Working Professionals"
        title="Featured Professional Programs"
        category="professional"
        count={8}
        testId="featured-professional"
      />
      <Audience />
      <ResearchBand />
      <ProgramSection
        index="05"
        eyebrow="For School Students"
        title="School Programs"
        category="school"
        count={5}
        testId="school-programs"
      />
      <Stats />
      <Why />
      <HowItWorks />
      <Ecosystem />
      <FinalCta />
    </div>
  );
}
