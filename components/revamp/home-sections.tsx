import Link from 'next/link';
import {
  ArrowUpRight,
  FlaskConical,
  GraduationCap,
  School,
} from 'lucide-react';
import {
  AUDIENCE,
  DOMAINS,
  LEARNING_PATHS,
  OFFER_LINKS,
  STATS,
  STEPS,
  WHY,
} from '@/lib/revamp-data';
import {
  PROFESSIONAL_PROGRAMS,
  RESEARCH_INTERNSHIP_PROGRAMS,
  SCHOOL_PROGRAMS,
} from '@/lib/courses';
import { ArrowButton, CountUp, Reveal, SectionHeading } from './ui';
import { ProgramCard, toCard } from './program-card';

const OFFERING_SPANS = [
  'md:col-span-2 lg:col-span-2 lg:row-span-2 min-h-[380px]',
  'lg:col-span-2',
  'lg:col-span-1',
  'lg:col-span-1',
  'lg:col-span-2',
  'md:col-span-2 lg:col-span-2',
];

export function DomainsMarquee() {
  const track = [...DOMAINS, ...DOMAINS];
  return (
    <section
      className="border-y border-[#0A1640]/10 bg-white py-8"
      data-testid="domains-marquee"
    >
      <p className="eyebrow mx-auto mb-6 max-w-7xl px-6 text-[#FF5A1F] sm:px-10">
        Domains We Cover{' '}
        <span className="text-[#0A1640]/60">
          · Comprehensive learning across space technology disciplines.
        </span>
      </p>
      <div className="overflow-hidden">
        <div className="revamp-marquee-track">
          {track.map((domain, index) => (
            <span
              key={`${domain}-${index}`}
              className="mx-8 flex items-center gap-16 font-display text-5xl font-semibold tracking-tight sm:text-7xl"
            >
              <span
                className={index % 2 ? 'text-outline' : 'text-[#0A1640]'}
                aria-hidden={index >= DOMAINS.length}
              >
                {domain}
              </span>
              <span className="text-3xl text-[#FF5A1F]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Offerings() {
  return (
    <section
      className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:py-36"
      data-testid="offerings-section"
    >
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          index="01"
          eyebrow="What We Offer"
          title="Explore Aerospace Learning, Innovation & Institutional Programs"
        />
        <Reveal className="max-w-sm text-[#0A1640]/70">
          Explore our range of aerospace learning, innovation, training, and
          institutional solutions.
        </Reveal>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:auto-rows-[270px] lg:grid-cols-4">
        {OFFER_LINKS.map((item, index) => (
          <Reveal
            key={item.slug}
            delay={index * 0.06}
            className={`${OFFERING_SPANS[index]} min-h-[300px] lg:min-h-0`}
          >
            <Link
              href={item.href}
              data-testid={`offering-card-${item.slug}`}
              className="group relative flex h-full flex-col justify-end overflow-hidden rounded-[1.6rem] bg-[#0A1640] p-6 sm:p-8"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.img}
                alt={item.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform [transition-duration:1.4s] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1640] via-[#0A1640]/55 to-[#0A1640]/5" />
              <span className="eyebrow absolute left-6 top-6 rounded-full bg-white/15 px-3 py-1 text-white backdrop-blur sm:left-8 sm:top-8">
                0{index + 1} · {item.tag}
              </span>
              <span className="absolute right-6 top-6 grid h-11 w-11 place-items-center rounded-full bg-white text-[#0A1640] transition-transform duration-500 group-hover:rotate-45 group-hover:bg-[#FF5A1F] group-hover:text-white sm:right-8 sm:top-8">
                <ArrowUpRight className="h-5 w-5" />
              </span>
              <div className="relative">
                <h3
                  className={`font-display font-semibold leading-tight text-white ${
                    index === 0 ? 'text-3xl sm:text-4xl' : 'text-2xl'
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed text-white/80 ${
                    index === 0 ? 'max-w-md' : 'max-w-xs'
                  }`}
                >
                  {item.text}
                </p>
                <span className="mt-4 inline-block text-sm font-semibold text-white underline decoration-[#FF5A1F] underline-offset-4">
                  {item.cta}
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function LearningPaths() {
  return (
    <section
      className="relative overflow-hidden bg-white py-24 lg:py-36"
      data-testid="learning-path-section"
    >
      <div className="blueprint absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-10">
        <SectionHeading
          index="02"
          eyebrow="Choose Your Learning Path"
          title="Choose Your Learning Path"
          text="From a free foundation session to a 3-month Deep Research Program — find the path that fits your goals."
        />

        <div className="relative mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          <div className="absolute left-0 right-0 top-[34px] hidden h-px bg-gradient-to-r from-[#0047FF] via-[#0047FF]/40 to-[#FF5A1F] lg:block" />
          {LEARNING_PATHS.map((path, index) => {
            const isLast = index === LEARNING_PATHS.length - 1;
            return (
              <Reveal
                key={path.name}
                delay={index * 0.08}
                className="relative flex flex-col"
              >
                <div className="mb-6 hidden h-[68px] items-center lg:flex">
                  <span
                    className={`grid h-5 w-5 place-items-center rounded-full ring-8 ${
                      isLast
                        ? 'bg-[#FF5A1F] ring-[#FF5A1F]/15'
                        : 'bg-[#0047FF] ring-[#0047FF]/10'
                    }`}
                  />
                </div>
                <div
                  data-testid={`path-card-${index}`}
                  className={`lift flex flex-1 flex-col rounded-[1.4rem] border p-6 ${
                    isLast
                      ? 'border-[#FF5A1F] bg-[#FF5A1F] text-white'
                      : 'border-[#0A1640]/10 bg-[#F5F6F2] text-[#0A1640]'
                  }`}
                >
                  <span
                    className={`font-mono-tech text-xs ${
                      isLast ? 'text-white/80' : 'text-[#0A1640]/55'
                    }`}
                  >
                    STAGE 0{index + 1}
                  </span>
                  <p className="mt-6 font-display text-3xl font-semibold">
                    {path.dur}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-medium">
                    {path.name}
                  </h3>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isLast ? 'text-white/90' : 'text-[#0A1640]/70'
                    }`}
                  >
                    {path.text}
                  </p>
                  {isLast && (
                    <Link
                      href="/research-internship"
                      data-testid="path-explore-research"
                      className="mt-auto pt-6 text-sm font-semibold underline underline-offset-4"
                    >
                      Explore →
                    </Link>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const AUDIENCE_ICONS = {
  'graduation-cap': GraduationCap,
  school: School,
  'flask-conical': FlaskConical,
};

export function Audience() {
  return (
    <section
      className="mx-auto grid max-w-7xl gap-4 px-6 pb-24 sm:px-10 md:grid-cols-3 lg:pb-32"
      data-testid="audience-section"
    >
      {AUDIENCE.map((item, index) => {
        const Icon = AUDIENCE_ICONS[item.icon];
        return (
          <Reveal key={item.title} delay={index * 0.08}>
            <Link
              href={item.href}
              data-testid={`audience-card-${index}`}
              className="group flex h-full flex-col rounded-[1.4rem] border border-[#0A1640]/10 bg-white p-8 transition-colors duration-500 hover:border-[#0047FF] hover:bg-[#0047FF]"
            >
              <Icon className="h-9 w-9 text-[#0047FF] transition-colors duration-500 group-hover:text-white" />
              <h3 className="mt-8 font-display text-2xl font-semibold leading-tight text-[#0A1640] transition-colors duration-500 group-hover:text-white">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#0A1640]/70 transition-colors duration-500 group-hover:text-white/85">
                {item.text}
              </p>
              <span className="mt-auto flex items-center gap-2 pt-8 text-sm font-semibold text-[#0A1640] transition-colors duration-500 group-hover:text-white">
                Explore {item.cta}{' '}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
              </span>
            </Link>
          </Reveal>
        );
      })}
    </section>
  );
}

export function ProgramSection({
  index,
  eyebrow,
  title,
  category,
  count,
  testId,
}: {
  index: string;
  eyebrow: string;
  title: string;
  category: 'professional' | 'school';
  count: number;
  testId: string;
}) {
  const source =
    category === 'professional' ? PROFESSIONAL_PROGRAMS : SCHOOL_PROGRAMS;

  return (
    <section
      className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:py-32"
      data-testid={testId}
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading index={index} eyebrow={eyebrow} title={title} />
        <ArrowButton
          href={`/programs?category=${category}`}
          variant="ghost"
          testId={`${testId}-view-all`}
        >
          View all
        </ArrowButton>
      </div>

      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {source.slice(0, count).map((program, cardIndex) => (
          <Reveal key={program.slug} delay={(cardIndex % 3) * 0.08}>
            <ProgramCard program={toCard(program)} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function ResearchBand() {
  const tracks = RESEARCH_INTERNSHIP_PROGRAMS.slice(0, 4);

  return (
    <section
      className="noise relative overflow-hidden bg-[#0A1640] py-24 lg:py-36"
      data-testid="research-band"
    >
      <picture>
        <source media="(min-width: 768px)" srcSet="/assets/facts.webp" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/facts.jpg"
          alt="Milky Way galaxy over the night sky"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
      </picture>
      <div className="blueprint-dark absolute inset-0" />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-6 sm:px-10 lg:grid-cols-2">
        <div>
          <SectionHeading
            dark
            index="04"
            eyebrow="Research Internship"
            title={
              <>
                Go Beyond Learning.{' '}
                <span className="text-[#FF8A5B]">Research &amp; Publish.</span>
              </>
            }
            text="Our 3-month Research Internship programs take you through theory, design, simulation, research methodology, and research paper development — with guidance for publication."
          />
          <Reveal className="mt-10">
            <ArrowButton
              href="/research-internship"
              variant="accent"
              testId="research-band-cta"
            >
              Explore Research Internships
            </ArrowButton>
          </Reveal>
        </div>

        <Reveal className="border-t border-white/15 lg:mt-6">
          {tracks.map((track, index) => (
            <Link
              key={track.slug}
              href={`/programs/${track.slug}`}
              data-testid={`research-track-${index}`}
              className="group relative flex items-center justify-between gap-6 overflow-hidden border-b border-white/15 py-6"
            >
              <span className="flex items-baseline gap-5">
                <span className="font-mono-tech text-xs text-orange-300">
                  R{index + 1}
                </span>
                <span className="font-display text-2xl font-medium text-white transition-transform duration-500 group-hover:translate-x-3 sm:text-3xl">
                  {track.name.replace(' — Research Internship', '')}
                </span>
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={toCard(track).img}
                alt=""
                className="clip-notch-sm hidden h-16 w-24 shrink-0 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 sm:block"
              />
              <ArrowUpRight className="h-5 w-5 shrink-0 text-white transition-transform duration-500 group-hover:rotate-45" />
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <section
      className="noise relative overflow-hidden bg-[#0047FF] py-20 text-white"
      data-testid="stats-section"
    >
      <div className="blueprint-dark absolute inset-0" />
      <div className="relative mx-auto mb-14 max-w-7xl px-6 sm:px-10">
        <h2 className="font-display text-4xl font-semibold sm:text-5xl">
          Our Impact
        </h2>
        <p className="mt-3 text-white/85">
          Measurable outcomes from our space technology education initiatives.
        </p>
      </div>
      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-y-12 px-6 sm:px-10 lg:grid-cols-4">
        {STATS.map((stat, index) => (
          <Reveal
            key={stat.label}
            delay={index * 0.08}
            className="border-l border-white/25 pl-6"
          >
            <p className="font-display text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
              <CountUp
                value={stat.value}
                suffix={stat.suffix}
                testId={`stat-value-${index}`}
              />
            </p>
            <p className="mt-2 text-sm text-white/85">{stat.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Why({
  index = '06',
  eyebrow = 'Why Aeroin?',
  title = 'Why Aeroin?',
  text = 'Practical, industry-aligned space technology education.',
  items = WHY,
}: {
  index?: string;
  eyebrow?: string;
  title?: string;
  text?: string;
  items?: { title: string; text: string }[];
}) {
  return (
    <section
      className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:py-36"
      data-testid="why-section"
    >
      <SectionHeading
        index={index}
        eyebrow={eyebrow}
        title={title}
        text={text}
      />
      <div className="mt-14 grid border-l border-t border-[#0A1640]/10 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <Reveal
            key={item.title}
            delay={(index % 3) * 0.08}
            className="group relative border-b border-r border-[#0A1640]/10 p-8 transition-colors duration-500 hover:bg-white sm:p-10"
          >
            <span className="font-mono-tech text-xs text-[#FF5A1F]">
              0{index + 1}
            </span>
            <h3 className="mt-10 font-display text-2xl font-semibold text-[#0A1640]">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#0A1640]/70">
              {item.text}
            </p>
            <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#0047FF] transition-[width] duration-700 group-hover:w-full" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section
      className="mx-auto max-w-7xl px-6 pb-24 sm:px-10 lg:pb-36"
      data-testid="how-it-works-section"
    >
      <SectionHeading
        index="07"
        eyebrow="How It Works"
        title="How It Works"
        text="Get from program discovery to enrollment in four simple steps."
      />
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, index) => (
          <Reveal key={step.title} delay={index * 0.08}>
            <div
              className="lift relative h-full overflow-hidden rounded-[1.4rem] border border-[#0A1640]/10 bg-white p-8"
              data-testid={`step-card-${index}`}
            >
              <span className="absolute -right-2 -top-6 font-display text-[7rem] font-bold leading-none text-[#0047FF]/[0.08]">
                {index + 1}
              </span>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#0A1640] font-mono-tech text-sm text-white">
                0{index + 1}
              </span>
              <h3 className="mt-8 font-display text-2xl font-semibold text-[#0A1640]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#0A1640]/70">
                {step.text}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-8 text-sm text-[#0A1640]/70">
        Not sure where to begin?{' '}
        <Link
          href="/contact?type=Free%20Demo%20Session"
          className="font-semibold text-[#0047FF] underline underline-offset-4"
          data-testid="how-it-works-demo-link"
        >
          Book a free demo session
        </Link>
        .
      </Reveal>
    </section>
  );
}
