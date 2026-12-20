'use client';

import Link from 'next/link';
import {
  BadgeCheck,
  Check,
  ClipboardCheck,
  Info,
  Route,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { STATS } from '@/lib/revamp-data';
import { ArrowButton, CountUp, Reveal, SectionHeading } from './ui';

const PILLARS = [
  {
    icon: Users,
    title: 'Taught, not streamed',
    points: [
      'Live sessions led by aerospace engineers and technical mentors',
      'Time for doubts in every session, not a support queue',
      'Online or on campus, depending on your institution',
    ],
    outcome: 'You leave with your questions answered, not a folder of links.',
  },
  {
    icon: ClipboardCheck,
    title: 'You finish with something to show',
    points: [
      'Every program ends in a project: a design study, simulation run or working build',
      'Your mentor reviews the project before certification',
      'Certificate of completion issued on successful submission',
    ],
    outcome:
      'A portfolio piece you can explain in an interview or admission review.',
  },
  {
    icon: Route,
    title: 'A path that keeps going',
    points: [
      'Start free with a one-to-one discovery session — no payment, no registration',
      'Step from 15 days to 4 or 8 weeks as your goals grow',
      'Continue into a 3-month research internship with paper guidance',
    ],
    outcome: 'Stop at the depth you need, or carry on into research.',
  },
];

const INCLUDED = [
  'Live mentor sessions',
  'Project review & feedback',
  'Certificate of completion',
  'WhatsApp support',
];

export default function AeroinWhy() {
  return (
    <section
      className="relative bg-white py-24 lg:py-32"
      aria-labelledby="why-heading"
      data-testid="why-aeroin-section"
    >
      <div className="container-shell">
        <SectionHeading
          index="03"
          eyebrow="Why Aeroin EduTech"
          title={
            <>
              Why learners <span className="text-[#0047FF]">trust us.</span>
            </>
          }
          text="Aeroin EduTech is the education division of Aeroin SpaceTech and an ISRO-registered space tutor. Here is what that backing actually means for you."
        />

        <div className="mt-8 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0047FF]/25 bg-[#0047FF]/5 px-4 py-2 text-sm font-semibold text-[#0047FF]">
            <BadgeCheck className="h-4 w-4" aria-hidden="true" />
            ISRO Registered Space Tutor
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0A1640]/10 bg-[#F5F6F2] px-4 py-2 text-sm font-medium text-[#0A1640]/75">
            Education division of Aeroin SpaceTech Pvt. Ltd.
          </span>
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-3 border-y border-[#0A1640]/10 py-8 md:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="px-1">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <p className="font-display text-3xl font-semibold text-[#0A1640] sm:text-4xl">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-sm text-[#0A1640]/60">{stat.label}</p>
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={index * 0.07} className="h-full">
                <article className="flex h-full flex-col rounded-[1.4rem] border border-[#0A1640]/10 bg-white p-7">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#0047FF]/10 text-[#0047FF]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold text-[#0A1640]">
                    {pillar.title}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {pillar.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-2.5 text-sm leading-relaxed text-[#0A1640]/75"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0047FF]"
                          aria-hidden="true"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-auto rounded-xl bg-[#F5F6F2] p-4 text-sm font-medium leading-relaxed text-[#0A1640]/80">
                    {pillar.outcome}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-4 rounded-[1.4rem] border border-[#FF5A1F]/25 bg-[#FF5A1F]/[0.04] p-7 sm:p-8">
          <div className="flex items-start gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#FF5A1F]/[0.12] text-[#C2410C]">
              <Info className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold text-[#0A1640]">
                Two things we won&apos;t oversell
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <p className="text-sm leading-relaxed text-[#0A1640]/75">
                  <span className="font-semibold text-[#0A1640]">
                    Publication acceptance.
                  </span>{' '}
                  We guide paper preparation and submission through an
                  appropriate journal or conference. Acceptance depends on peer
                  review, so we never guarantee it.
                </p>
                <p className="text-sm leading-relaxed text-[#0A1640]/75">
                  <span className="font-semibold text-[#0A1640]">
                    Job placement.
                  </span>{' '}
                  We don&apos;t promise a job. We focus on project experience,
                  research exposure and a certificate you can show.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 flex flex-col gap-6 border-t border-[#0A1640]/10 pt-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="eyebrow !text-[0.7rem] text-[#0A1640]/50">
              Included in every program
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {INCLUDED.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#0A1640]/10 bg-white px-3 py-1.5 text-xs font-medium text-[#0A1640]/75"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[#0047FF]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-3">
            <ArrowButton href="/programs" testId="why-explore-programs">
              Explore Programs
            </ArrowButton>
            <Link
              href="/contact?type=Free%20Demo%20Session"
              className="inline-flex items-center gap-2 rounded-full border border-[#0A1640]/20 px-6 py-3 text-sm font-semibold text-[#0A1640] transition-colors hover:bg-[#0A1640] hover:text-white"
            >
              Book a free session
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
