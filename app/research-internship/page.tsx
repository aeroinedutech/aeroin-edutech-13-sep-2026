import Link from 'next/link';
import { Check, Clock, Gauge } from 'lucide-react';
import { PageHero } from '@/components/revamp/page-hero';
import { Reveal, SectionHeading } from '@/components/revamp/ui';
import { RESEARCH_INTERNSHIP_PROGRAMS } from '@/lib/courses';
import { RESEARCH_CONTENT } from '@/lib/revamp-data';
import { toCard } from '@/components/revamp/program-card';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Research Internship in Aerospace & Space Technology | Aeroin EduTech',
  description:
    '3-month research internships in aerospace and space technology with theory, design, simulation, research and research paper publication guidance.',
  path: '/research-internship',
  keywords: [
    'space science programs',
    'aerospace engineering training',
    'research internship',
    'space technology education',
  ],
});

const programs = RESEARCH_INTERNSHIP_PROGRAMS.map((program) => ({
  ...toCard(program),
  internshipFocus: program.internshipFocus,
  paymentLink: program.paymentLink,
}));

function IncludesPills({ items }: { items: readonly string[] }) {
  return (
    <div className="mt-6 flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className="inline-flex items-center gap-2 rounded-full border border-[#0A1640]/10 bg-white px-4 py-2 text-sm font-medium text-[#0A1640]"
        >
          <Check className="h-3.5 w-3.5 text-[#0047FF]" />
          {item}
        </span>
      ))}
    </div>
  );
}

export default function ResearchInternshipPage() {
  return (
    <div data-testid="research-page">
      <PageHero
        testId="research-hero"
        eyebrow="/ Research Internship"
        lines={[
          'Research Internship in',
          <span key="aerospace" className="text-[#0047FF]">
            Aerospace & Space Technology
          </span>,
        ]}
        text="Go beyond learning. Explore, design, simulate, research, and publish."
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="#research-programs"
            data-testid="research-hero-explore"
            className="inline-flex rounded-full bg-[#0047FF] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0A1640]"
          >
            Explore Research Programs
          </a>
          <a
            href="#apply"
            data-testid="research-hero-apply"
            className="inline-flex rounded-full border border-[#0A1640]/20 px-6 py-3 text-sm font-semibold text-[#0A1640] hover:bg-[#0A1640] hover:text-white"
          >
            Apply for Research Internship
          </a>
        </div>
      </PageHero>

      <section
        id="research-programs"
        className="container-shell scroll-mt-24 pb-24"
      >
        <SectionHeading
          index="01"
          eyebrow="3-Month Research Internship Programs"
          title="Research Internship Programs"
          text="Each program follows a structured 6-phase pathway: Theory → Design → Simulation → Research → Research Paper → Publication Guidance."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((program, index) => (
            <Reveal
              key={program.slug}
              delay={(index % 3) * 0.06}
              className="h-full"
            >
              <article
                className="lift flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-[#0A1640]/10 bg-white"
                data-testid={`research-card-${program.slug}`}
              >
                <Link
                  href={`/programs/${program.slug}`}
                  className="group relative aspect-[16/10] overflow-hidden"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={program.img}
                    alt={program.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform [transition-duration:1.2s] group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#FF5A1F] px-3 py-1 text-xs font-semibold text-white">
                    Deep Research
                  </span>
                  <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#0A1640]">
                    5.0 · Online / Offline
                  </span>
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-semibold leading-tight text-[#0A1640]">
                    {program.title}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-[#0047FF]">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> Duration: 3 Months
                    </span>
                    <span className="flex items-center gap-1">
                      <Gauge className="h-3.5 w-3.5" /> Level: Deep Research
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#0A1640]/75">
                    {program.internshipFocus ??
                      'A 3-month research internship with theory, design, simulation, research and paper development.'}
                  </p>
                  <p className="eyebrow mt-5 !text-[0.7rem] text-[#0A1640]/60">
                    Includes
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {RESEARCH_CONTENT.includes.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-[#F5F6F2] px-2.5 py-1 text-xs text-[#0A1640]/80"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto flex gap-2 pt-6">
                    <Link
                      href={`/programs/${program.slug}`}
                      data-testid={`research-view-${program.slug}`}
                      className="flex-1 rounded-full border border-[#0A1640]/20 py-2.5 text-center text-sm font-semibold text-[#0A1640] transition-colors hover:bg-[#0A1640] hover:text-white"
                    >
                      View Program
                    </Link>
                    <a
                      href={program.paymentLink ?? '/contact?type=Research%20Internship'}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={`research-apply-${program.slug}`}
                      className="flex-1 rounded-full bg-[#FF5A1F] py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[#0A1640]"
                    >
                      Apply
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="noise relative overflow-hidden bg-[#0A1640] py-24">
        <picture>
          <source media="(min-width: 768px)" srcSet="/assets/facts.webp" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/facts.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
        </picture>
        <div className="blueprint-dark absolute inset-0" />
        <div className="relative container-shell">
          <SectionHeading
            dark
            index="02"
            eyebrow="Research Internship Structure"
            title="Research Internship Structure"
            text="A 6-phase pathway from foundational theory to research paper publication."
          />
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {RESEARCH_CONTENT.structure.map(([title, text], index) => (
              <Reveal key={title} delay={(index % 3) * 0.06}>
                <div
                  className="h-full rounded-[1.4rem] border border-white/15 bg-white/[0.06] p-7 backdrop-blur-md"
                  data-testid={`research-phase-${index}`}
                >
                  <span className="font-mono-tech text-xs text-orange-300">
                    PHASE {index + 1}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-white">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    {text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-sm text-white/70">
            {RESEARCH_CONTENT.note}
          </p>
        </div>
      </section>

      <section className="grid grid-cols-1 container-shell gap-12 py-24 lg:grid-cols-2">
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="Who Is This For?"
            title="Who Is This For?"
            text="The Research Internship pathway is suitable for:"
          />
          <IncludesPills items={RESEARCH_CONTENT.who} />
        </Reveal>
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="Recommended Background"
            title="Recommended Background"
          />
          <IncludesPills items={RESEARCH_CONTENT.background} />
        </Reveal>
      </section>

      <section className="container-shell pb-24">
        <SectionHeading
          index="05"
          eyebrow="What You'll Gain"
          title="What You'll Gain"
          text="Build technical expertise, research skills, and a strong academic portfolio."
        />
        <div className="mt-12 grid border-l border-t border-[#0A1640]/10 sm:grid-cols-2 lg:grid-cols-3">
          {RESEARCH_CONTENT.gains.map(([title, text], index) => (
            <Reveal
              key={title}
              className="group relative border-b border-r border-[#0A1640]/10 p-8 transition-colors duration-500 hover:bg-white"
            >
              <span className="font-mono-tech text-xs text-[#FF5A1F]">
                0{index + 1}
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold text-[#0A1640]">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#0A1640]/70">
                {text}
              </p>
              <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#0047FF] transition-[width] duration-700 group-hover:w-full" />
            </Reveal>
          ))}
        </div>
      </section>

      <section id="apply" className="scroll-mt-24 px-3 py-3 sm:px-6 sm:py-6">
        <div className="clip-notch relative overflow-hidden bg-[#0A1640] px-6 py-20 sm:px-16 lg:py-28">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/resarcg_ft_bg.webp"
            loading="lazy"
            decoding="async"
            alt="Team collaborating in a workshop"
            className="absolute inset-0 h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1640] via-[#0A1640]/80 to-transparent" />
          <Reveal className="relative max-w-2xl">
            <h2 className="font-display text-4xl font-semibold leading-[1.02] text-white sm:text-6xl">
              Apply for Research Internship
            </h2>
            <p className="mt-5 text-base text-white/80 md:text-lg">
              Take the next step in your aerospace and space-technology research
              journey. Enroll in a 3-month Research Internship program today.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#research-programs"
                data-testid="research-cta-explore"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF5A1F] px-6 py-3 text-sm font-semibold text-white hover:bg-white hover:text-[#0A1640]"
              >
                Explore Research Programs
              </a>
              <Link
                href="/contact?type=Research%20Internship"
                data-testid="research-cta-contact"
                className="inline-flex rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white hover:text-[#0A1640]"
              >
                Contact for Details
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
