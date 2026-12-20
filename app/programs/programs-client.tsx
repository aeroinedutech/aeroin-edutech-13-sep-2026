'use client';

import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { GraduationCap, Rocket, Search, Sparkles, Satellite } from 'lucide-react';
import {
  ALL_PROGRAMS,
  RESEARCH_INTERNSHIP_PROGRAMS,
} from '@/lib/courses';
import { FilterSelect } from '@/components/revamp/filter-select';
import { ProgramCard, toCard, type CardProgram } from '@/components/revamp/program-card';
import { ArrowButton, HeadlineLines, SectionHeading } from '@/components/revamp/ui';
import { ABOUT_DOMAINS } from '@/lib/revamp-data';

const CATEGORY_TABS: [string, string][] = [
  ['all', 'All Programs'],
  ['professional', 'Professional'],
  ['school', 'School'],
];

const programs: CardProgram[] = ALL_PROGRAMS.map(toCard).filter(
  (program) => program.category !== 'research',
);
const researchPrograms: CardProgram[] =
  RESEARCH_INTERNSHIP_PROGRAMS.map(toCard);

const SUBJECTS = ABOUT_DOMAINS.filter((domain) =>
  programs.some((program) => program.tags.includes(domain)),
);
const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

export function ProgramsClient() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category');
  const [category, setCategory] = useState(
    initialCategory === 'professional' || initialCategory === 'school'
      ? initialCategory
      : 'all',
  );
  const [search, setSearch] = useState('');
  const [subject, setSubject] = useState('all');
  const [level, setLevel] = useState('all');

  const filtered = useMemo(
    () =>
      programs.filter(
        (program) =>
          (category === 'all' || program.category === category) &&
          (subject === 'all' || program.tags.includes(subject)) &&
          (level === 'all' || program.level === level) &&
          (!search ||
            `${program.title} ${program.text} ${program.tags.join(' ')}`
              .toLowerCase()
              .includes(search.toLowerCase())),
      ),
    [category, subject, level, search],
  );

  const clearFilters = () => {
    setSearch('');
    setSubject('all');
    setLevel('all');
    setCategory('all');
  };

  return (
    <div data-testid="programs-page">
      <section
        className="noise relative overflow-hidden pb-16 pt-36 sm:pt-44"
        data-testid="programs-hero"
      >
        <div className="blueprint absolute inset-0 [mask-image:radial-gradient(ellipse_at_20%_30%,black_30%,transparent_75%)]" />
        <div className="relative container-shell">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#FF5A1F]/10 px-4 py-1.5 text-xs font-semibold text-[#C2410C]">
            <Rocket className="h-3.5 w-3.5" /> Admissions Open
          </span>
          <h1 className="mt-6 max-w-5xl font-display text-5xl font-semibold leading-[0.95] text-[#0A1640] sm:text-6xl lg:text-[5.5rem]">
            <HeadlineLines
              lines={[
                'Space Technology',
                <span key="programs" className="text-[#0047FF]">
                  Programs
                </span>,
              ]}
            />
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-[#0A1640]/75 md:text-lg">
            Explore industry-focused programs in Rocket Propulsion, CubeSat
            Technology, Satellite Systems, Space Robotics, Drones &amp; UAVs
            and more.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {[
              [Satellite, 'Practical'],
              [GraduationCap, 'Industry Focus'],
              [Sparkles, 'Expert Led'],
            ].map(([Icon, label]) => {
              const IconComponent = Icon as typeof Satellite;
              return (
                <span
                  key={label as string}
                  className="inline-flex items-center gap-2 rounded-full border border-[#0A1640]/10 bg-white px-4 py-2 text-sm font-semibold text-[#0A1640]"
                >
                  <IconComponent className="h-4 w-4 text-[#0047FF]" />
                  {label as string}
                </span>
              );
            })}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#explore"
              data-testid="programs-hero-explore"
              className="inline-flex rounded-full bg-[#0047FF] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0A1640]"
            >
              Explore Programs
            </a>
            <ArrowButton
              href="/contact"
              variant="ghost"
              testId="programs-hero-talk"
            >
              Talk to Us
            </ArrowButton>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm font-medium text-[#C2410C]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF5A1F]" />
            Limited seats available for upcoming batches
          </p>
        </div>
      </section>

      <section
        id="explore"
        className="container-shell scroll-mt-24 pb-20"
      >
        <SectionHeading
          index="01"
          eyebrow="Explore Our Programs"
          title="Explore Our Programs"
          text="Choose a learning path based on your academic level and career goals."
        />

        <div className="mt-10 flex flex-col gap-3 rounded-[1.4rem] border border-[#0A1640]/10 bg-white/85 p-3 backdrop-blur-xl lg:flex-row lg:items-center">
          <div className="flex flex-wrap gap-1">
            {CATEGORY_TABS.map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setCategory(value)}
                data-testid={`programs-filter-${value}`}
                className={`relative whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-300 ${
                  category === value
                    ? 'text-white'
                    : 'text-[#0A1640] hover:bg-[#0A1640]/5'
                }`}
              >
                {category === value && (
                  <motion.span
                    layoutId="cat-pill"
                    className="absolute inset-0 rounded-full bg-[#0047FF]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{label}</span>
              </button>
            ))}
          </div>

          <label className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0A1640]/50" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search programs..."
              data-testid="programs-search-input"
              className="h-11 w-full rounded-full border border-[#0A1640]/10 bg-white pl-11 pr-4 text-sm text-[#0A1640] outline-none placeholder:text-[#0A1640]/45 focus:border-[#0047FF]"
            />
          </label>

          <div className="flex flex-col gap-3 sm:flex-row">
            <FilterSelect
              value={subject}
              onChange={setSubject}
              all="All Categories"
              options={SUBJECTS}
              testId="programs-subject-filter"
            />
            <FilterSelect
              value={level}
              onChange={setLevel}
              all="All Levels"
              options={LEVELS}
              testId="programs-level-filter"
            />
          </div>
        </div>

        <p
          className="mt-8 font-mono-tech text-xs text-[#0A1640]/60"
          data-testid="programs-count"
        >
          {String(filtered.length).padStart(2, '0')} PROGRAMS FOUND
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((program, index) => (
            <motion.div
              key={program.slug}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.05 }}
            >
              <ProgramCard program={program} />
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="py-20 text-center" data-testid="programs-empty">
            <p className="text-[#0A1640]/70">
              No programs match your filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              data-testid="programs-clear-filters"
              className="mt-4 rounded-full border border-[#0A1640]/20 px-5 py-2 text-sm font-semibold text-[#0A1640] hover:bg-[#0A1640] hover:text-white"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>

      <section
        className="noise relative overflow-hidden bg-[#0A1640] py-20"
        data-testid="programs-research-section"
      >
        <div className="blueprint-dark absolute inset-0" />
        <div className="relative container-shell">
          <SectionHeading
            dark
            index="02"
            eyebrow="Research Internship"
            title="Research Internship — 3-Month Programs"
            text="Theory + Design + Simulation + Research + Paper Publication"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {researchPrograms.map((program) => (
              <ProgramCard key={program.slug} program={program} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
