import Link from 'next/link';
import { ArrowUpRight, Check, ChevronRight } from 'lucide-react';
import { PageHero } from '@/components/revamp/page-hero';
import { ArrowButton, Reveal, SectionHeading } from '@/components/revamp/ui';
import { Ecosystem } from '@/components/revamp/ecosystem';
import { Stats, Why } from '@/components/revamp/home-sections';
import {
  ABOUT_DOMAINS,
  ABOUT_WHY,
  GALLERY,
  JOURNEY,
  KEYWORDS,
  LEARNING_OPPORTUNITIES,
  LEARNING_STAGES,
  MISSION_LIST,
  UNIVERSITIES,
  WHAT_WE_DO,
} from '@/lib/revamp-data';

const GALLERY_SPANS = [
  'lg:col-span-2 lg:row-span-2',
  '',
  '',
  'lg:col-span-2',
  '',
  '',
  '',
  '',
];

export const metadata = {
  title: 'About Aeroin EduTech | Space Technology Education',
  description:
    'Aeroin EduTech is the dedicated education division of Aeroin SpaceTech Pvt. Ltd., making aerospace and space technology education practical, accessible and industry-oriented.',
};

export default function AboutPage() {
  return (
    <div data-testid="about-page">
      <PageHero
        testId="about-hero"
        eyebrow="/ About"
        lines={[
          'About',
          <span key="aeroin" className="text-[#0047FF]">
            Aeroin EduTech
          </span>,
        ]}
        text="Aeroin EduTech is the dedicated education and learning division of Aeroin SpaceTech Pvt. Ltd., focused on making aerospace and space technology education practical, accessible, and industry-oriented. We combine theoretical knowledge with hands-on learning, technical projects, research opportunities, expert-led sessions, and real-world aerospace applications to prepare students and aspiring professionals for the rapidly evolving space industry."
      >
        <p className="mt-6 font-display text-xl font-semibold text-[#FF5A1F]">
          Empowering the Next Generation Through Space Technology Education
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ArrowButton href="/programs" testId="about-explore-programs">
            Explore Programs
          </ArrowButton>
          <ArrowButton
            href="/research-internship"
            variant="ghost"
            testId="about-research-btn"
          >
            Research Internship
          </ArrowButton>
        </div>
      </PageHero>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-10 lg:grid-cols-2">
        <SectionHeading index="01" eyebrow="Who We Are" title="Who We Are" />
        <Reveal className="space-y-5 text-base leading-relaxed text-[#0A1640]/75">
          <p>
            Aeroin EduTech is the dedicated learning division of Aeroin
            SpaceTech Pvt. Ltd., created to bridge the gap between academic
            education and real-world aerospace and space technology experience.
          </p>
          <p>
            Our focus is to provide learners with opportunities to understand,
            explore, design, simulate, build, and research technologies relevant
            to the aerospace and space industry.
          </p>
          <p>
            Through structured programs, practical projects, technical
            workshops, internships, expert interactions, and research-oriented
            learning, Aeroin EduTech aims to develop the technical capabilities
            and problem-solving mindset required by the next generation of
            engineers, researchers, innovators, and space professionals.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-7xl gap-4 px-6 pb-24 sm:px-10 lg:grid-cols-2">
        <Reveal className="noise relative overflow-hidden rounded-[1.8rem] bg-[#0047FF] p-10 text-white sm:p-14">
          <p className="eyebrow text-white/80">Our Vision</p>
          <h3
            className="mt-6 font-display text-3xl font-semibold leading-tight sm:text-4xl"
            data-testid="about-vision"
          >
            To inspire, educate, and empower the next generation of aerospace
            and space-technology professionals.
          </h3>
          <p className="mt-6 text-white/85">
            A future where students and aspiring engineers have access to
            practical, research-driven, and industry-relevant space technology
            education from an early stage of their academic journey.
          </p>
        </Reveal>
        <Reveal
          delay={0.1}
          className="rounded-[1.8rem] border border-[#0A1640]/10 bg-white p-10 sm:p-14"
        >
          <p className="eyebrow text-[#FF5A1F]">Our Mission</p>
          <h3 className="mt-6 font-display text-2xl font-semibold leading-tight text-[#0A1640]">
            To bridge the gap between academic learning and real-world aerospace
            experience.
          </h3>
          <ul className="mt-6 grid gap-3">
            {MISSION_LIST.map((item) => (
              <li key={item} className="flex gap-3 text-sm text-[#0A1640]/80">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0047FF]" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <Why
        index="02"
        eyebrow="What We Do"
        title="What We Do"
        text="Comprehensive learning experiences across space technology and aerospace engineering."
        items={WHAT_WE_DO}
      />

      <section
        className="mx-auto max-w-7xl px-6 pb-24 sm:px-10"
        data-testid="gallery-section"
      >
        <SectionHeading
          index="03"
          eyebrow="Gallery"
          title="Moments at Aeroin EduTech"
          text="A glimpse into our workshops, boot camps, guest lectures, collaborations, and events."
        />
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[220px] lg:grid-cols-4">
          {GALLERY.map((item, index) => (
            <Reveal
              key={item.src}
              delay={(index % 4) * 0.05}
              className={`${GALLERY_SPANS[index % 8]} aspect-[4/3] lg:aspect-auto`}
            >
              <figure
                className="group relative h-full overflow-hidden rounded-[1.4rem] bg-[#0A1640]"
                data-testid={`gallery-item-${index}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform [transition-duration:1.2s] group-hover:scale-110"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A1640]/90 to-transparent p-5 text-sm font-semibold text-white">
                  {item.title}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white py-24" data-testid="approach-section">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <SectionHeading
            index="04"
            eyebrow="Our four-stage learning approach"
            title={
              <>
                Learn. Build. Research.{' '}
                <span className="text-[#FF5A1F]">Innovate.</span>
              </>
            }
            text="Our four-stage learning approach takes you from foundational knowledge to innovation."
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LEARNING_STAGES.map((stage, index) => (
              <Reveal key={stage.title} delay={index * 0.08}>
                <div className="lift h-full rounded-[1.4rem] bg-[#F5F6F2] p-8">
                  <p className="font-display text-6xl font-bold text-[#0047FF]/20">
                    0{index + 1}
                  </p>
                  <h3 className="mt-6 font-display text-2xl font-semibold uppercase tracking-tight text-[#0A1640]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#0A1640]/70">
                    {stage.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        className="mx-auto max-w-7xl px-6 py-24 sm:px-10"
        data-testid="learning-opps-section"
      >
        <SectionHeading
          index="05"
          eyebrow="Learning Opportunities"
          title="Learning Opportunities at Aeroin EduTech"
          text="Programs designed for every stage of your space technology journey."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LEARNING_OPPORTUNITIES.map((item, index) => (
            <Reveal key={item.title} delay={(index % 3) * 0.06}>
              <Link
                href={item.href}
                data-testid={`about-opp-${index}`}
                className="group flex h-full flex-col rounded-[1.4rem] border border-[#0A1640]/10 bg-white p-7 transition-colors duration-500 hover:border-[#0047FF] hover:bg-[#0047FF]"
              >
                <h3 className="font-display text-2xl font-semibold text-[#0A1640] transition-colors group-hover:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#0A1640]/70 transition-colors group-hover:text-white/85">
                  {item.text}
                </p>
                <span className="mt-auto flex items-center gap-2 pt-6 text-sm font-semibold text-[#0047FF] transition-colors group-hover:text-white">
                  Learn More{' '}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section
        className="mx-auto max-w-7xl px-6 pb-24 sm:px-10"
        data-testid="explore-domains-section"
      >
        <SectionHeading
          index="06"
          eyebrow="Domains"
          title="Explore Space Technology With Us"
          text="Comprehensive learning across aerospace and space technology disciplines."
        />
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {ABOUT_DOMAINS.map((domain, index) => (
            <Reveal key={domain} delay={(index % 4) * 0.04}>
              <div className="lift flex h-full items-center gap-3 rounded-2xl border border-[#0A1640]/10 bg-white p-5">
                <span className="font-mono-tech text-xs text-[#FF5A1F]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="font-display text-base font-semibold text-[#0A1640]">
                  {domain}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Stats />

      <section
        className="mx-auto grid max-w-7xl gap-12 px-6 py-24 sm:px-10 lg:grid-cols-2"
        data-testid="academia-connect-section"
      >
        <SectionHeading
          index="07"
          eyebrow="Industry–Academia Connect"
          title="Bridging Education, Industry & Innovation"
          text="Aeroin EduTech works to bridge the gap between academic education and the practical requirements of the aerospace and space-technology industry. Through collaborations with educational institutions, industry professionals, technical experts, and innovation ecosystems, we create opportunities for students and educators to gain exposure to practical engineering, emerging technologies, research, and industry-oriented learning."
        />
        <Reveal className="rounded-[1.6rem] bg-[#0A1640] p-8 text-white sm:p-10">
          <p className="eyebrow text-orange-300">
            Our Industry–Academia Initiatives
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {KEYWORDS.map((item) => (
              <li key={item} className="flex gap-2 text-sm text-white/85">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange-300" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <Ecosystem index="08" />

      <section
        className="mx-auto max-w-7xl px-6 py-24 sm:px-10"
        data-testid="academia-logos-section"
      >
        <SectionHeading
          index="09"
          eyebrow="Industry–Academia"
          title="Industry–Academia"
          text="Connecting learners and educators with leading academic institutions."
        />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {UNIVERSITIES.map((item) => (
            <div
              key={item.name}
              title={item.name}
              className="flex aspect-[3/2] items-center justify-center rounded-2xl border border-[#0A1640]/10 bg-white p-5"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.name}
                loading="lazy"
                className="max-h-[65%] max-w-[80%] object-contain"
              />
            </div>
          ))}
        </div>
      </section>

      <Why
        index="10"
        eyebrow="Why Choose Aeroin EduTech?"
        title="Why Choose Aeroin EduTech?"
        text="What sets our space technology education apart."
        items={ABOUT_WHY}
      />

      <section
        className="noise relative overflow-hidden bg-[#0A1640] py-24"
        data-testid="journey-section"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/planet.webp"
          loading="lazy"
          decoding="async"
          alt="Ringed planet floating in deep space"
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1640] via-[#0A1640]/80 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-6 sm:px-10">
          <SectionHeading
            dark
            index="11"
            eyebrow="Grow with the learner"
            title="Empowering the Next Generation of Space Innovators"
            text="From school students exploring their first aerospace concepts to engineering students working on advanced projects and research, Aeroin EduTech provides learning opportunities designed to grow with the learner."
          />
          <div className="mt-12 flex flex-wrap items-center gap-2">
            {JOURNEY.map((item, index) => (
              <Reveal
                key={item}
                delay={index * 0.08}
                className="flex items-center gap-2"
              >
                <span className="rounded-full border border-white/25 bg-white/10 px-5 py-2.5 font-display text-lg font-semibold text-white backdrop-blur">
                  {item}
                </span>
                {index < JOURNEY.length - 1 && (
                  <ChevronRight className="h-5 w-5 text-orange-300" />
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        className="px-3 py-3 sm:px-6 sm:py-6"
        data-testid="about-final-cta"
      >
        <div className="clip-notch relative overflow-hidden bg-[#0A1640] px-6 py-20 sm:px-16 lg:py-28">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/earth-night.webp"
            loading="lazy"
            decoding="async"
            alt="Earth from space at night"
            className="absolute inset-0 h-full w-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1640] via-[#0A1640]/75 to-transparent" />
          <Reveal className="relative max-w-2xl">
            <h2 className="font-display text-4xl font-semibold leading-[1.02] text-white sm:text-6xl">
              Start Your Journey Into Space Technology
            </h2>
            <p className="mt-5 text-base text-white/80 md:text-lg">
              Whether you are a student, educator, researcher, institution, or
              aspiring space professional, Aeroin EduTech provides opportunities
              to learn, build, research, and innovate in aerospace and space
              technology.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ArrowButton
                href="/programs"
                variant="accent"
                testId="about-cta-programs"
              >
                Explore Programs
              </ArrowButton>
              <ArrowButton
                href="/research-internship"
                variant="outlineLight"
                testId="about-cta-research"
              >
                Research Internship
              </ArrowButton>
              <ArrowButton
                href="/contact?type=Institutional%20Partnership"
                variant="outlineLight"
                testId="about-cta-partner"
              >
                Partner With Us
              </ArrowButton>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
