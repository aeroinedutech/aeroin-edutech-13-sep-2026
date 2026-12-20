'use client';

import Link from 'next/link';
import {
  ArrowUpRight,
  BookOpen,
  Cpu,
  FlaskConical,
  Sparkles,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { PRICING_TIERS } from '@/lib/pricing';
import { Reveal, SectionHeading } from './ui';

/**
 * Learning path stages.
 *
 * Durations and the learning structure are pulled from `PRICING_TIERS`
 * (the single source of truth) so this section cannot drift from the
 * program pages. No pricing is shown here — each stage links out instead.
 */
type Stage = {
  tierId: string;
  level: string;
  title?: string;
  blurb: string;
  href: string;
  icon: LucideIcon;
};

const STAGES: Stage[] = [
  {
    tierId: 'free demo',
    level: 'Start here',
    title: 'Discovery Session',
    blurb: 'Meet a mentor one-to-one, talk through your goals and leave with a plan.',
    href: '/contact?type=Free%20Demo%20Session',
    icon: Sparkles,
  },
  {
    tierId: '15-days',
    level: 'Beginner',
    blurb: 'Build the fundamentals of your chosen domain with guided practice.',
    href: '/programs',
    icon: BookOpen,
  },
  {
    tierId: '4-weeks',
    level: 'Intermediate',
    blurb: 'Turn theory into a design and validate it with engineering simulation.',
    href: '/programs',
    icon: Wrench,
  },
  {
    tierId: '8-weeks',
    level: 'Advanced',
    blurb: 'Add an advanced project and research practice to your portfolio.',
    href: '/programs',
    icon: Cpu,
  },
  {
    tierId: '3-months',
    level: 'Expert',
    blurb: 'Run a full research project, from literature review to paper guidance.',
    href: '/research-internship',
    icon: FlaskConical,
  },
];

const tierById = new Map(PRICING_TIERS.map((tier) => [tier.id, tier]));

export default function AeroinLearningPath() {
  return (
    <section
      id="learning-path"
      className="relative overflow-hidden bg-[#F5F6F2] py-24 lg:py-32"
      aria-label="Choose your learning path"
      data-testid="learning-path-section"
    >
      <div
        className="blueprint pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
        aria-hidden="true"
      />

      <div className="relative container-shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionHeading
              index="02"
              eyebrow="Choose your learning path"
              title={
                <>
                  Find your path to{' '}
                  <span className="text-[#0047FF]">the stars.</span>
                </>
              }
              text="Five stages, from a one-to-one discovery session to a full research project. Pick the depth you need — you can step up at any point."
            />
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#0A1640]/60 lg:pb-1">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A1F]" />
              Live mentor-led sessions
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0047FF]" />
              No registration to explore
            </span>
          </div>
        </div>

        <ol className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {STAGES.map((stage, index) => {
            const tier = tierById.get(stage.tierId);
            if (!tier) return null;

            const title = stage.title ?? tier.programType;
            const Icon = stage.icon;
            const popular = tier.popular === true;
            const discovery = tier.isFreeDemo === true;
            const chips = tier.learningStructure.split(' + ');

            return (
              <li key={tier.id} className="h-full">
                <Reveal delay={index * 0.06} className="h-full">
                  <article
                    className={`group relative flex h-full flex-col rounded-[1.4rem] border p-6 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 ${
                      popular
                        ? 'border-[#0A1640] bg-[#0A1640] text-white shadow-[0_24px_60px_-30px_rgba(10,22,64,0.55)]'
                        : discovery
                          ? 'border-[#FF5A1F]/35 bg-white'
                          : 'border-[#0A1640]/10 bg-white hover:border-[#0047FF]/30 hover:shadow-[0_20px_50px_-30px_rgba(10,22,64,0.4)]'
                    }`}
                    data-testid={`learning-stage-${index}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`eyebrow !text-[0.65rem] ${
                          popular
                            ? 'text-orange-300'
                            : discovery
                              ? 'text-[#C2410C]'
                              : 'text-[#0047FF]'
                        }`}
                      >
                        {stage.level}
                      </span>
                      <span
                        className={`font-mono-tech text-xs ${
                          popular ? 'text-white/40' : 'text-[#0A1640]/35'
                        }`}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div
                      className={`mt-5 grid h-10 w-10 shrink-0 place-items-center rounded-xl ${
                        popular
                          ? 'bg-white/10 text-orange-300'
                          : 'bg-[#0047FF]/10 text-[#0047FF]'
                      }`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </div>

                    <h3 className="mt-4 min-h-[3.1rem] font-display text-lg font-semibold leading-tight">
                      {title}
                    </h3>

                    <p
                      className={`text-sm ${
                        popular ? 'text-white/65' : 'text-[#0A1640]/55'
                      }`}
                    >
                      {tier.duration}
                    </p>

                    <ul className="mt-4 flex min-h-[3.6rem] flex-wrap content-start gap-1.5">
                      {chips.map((chip) => (
                        <li
                          key={chip}
                          className={`rounded-full border px-2.5 py-1 text-[11px] font-medium leading-4 ${
                            popular
                              ? 'border-white/15 text-white/70'
                              : 'border-[#0A1640]/10 text-[#0A1640]/65'
                          }`}
                        >
                          {chip}
                        </li>
                      ))}
                    </ul>

                    <p
                      className={`mt-3 line-clamp-3 min-h-[3.75rem] text-sm leading-relaxed ${
                        popular ? 'text-white/70' : 'text-[#0A1640]/65'
                      }`}
                    >
                      {stage.blurb}
                    </p>

                    <Link
                      href={stage.href}
                      className={`mt-auto inline-flex items-center justify-between gap-2 rounded-full py-2 pl-4 pr-2 text-sm font-semibold transition-colors duration-300 ${
                        popular
                          ? 'bg-white text-[#0A1640] hover:bg-[#FF5A1F] hover:text-white'
                          : 'bg-[#0A1640] text-white hover:bg-[#0047FF]'
                      }`}
                      data-testid={`learning-stage-${index}-cta`}
                    >
                      {discovery ? 'Book a demo' : 'Explore'}
                      <span
                        className={`grid h-7 w-7 place-items-center rounded-full ${
                          popular ? 'bg-[#0A1640]/10' : 'bg-white/15'
                        }`}
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </Link>

                    {popular && (
                      <span className="absolute -top-3 left-6 rounded-full bg-[#FF5A1F] px-3 py-1 text-[11px] font-semibold text-white">
                        Most chosen
                      </span>
                    )}
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <p className="mt-8 text-xs leading-relaxed text-[#0A1640]/60">
          Every stage is delivered live, online or on campus. Certificates are
          issued on successful project submission.
        </p>
      </div>
    </section>
  );
}
