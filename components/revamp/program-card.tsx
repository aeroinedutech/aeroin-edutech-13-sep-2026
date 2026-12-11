import Link from 'next/link';
import { ArrowUpRight, Monitor, Star } from 'lucide-react';
import type { Program } from '@/lib/courses';

export type CardProgram = {
  slug: string;
  title: string;
  text: string;
  img: string;
  tags: string[];
  category: 'professional' | 'school' | 'research';
  level: string;
  mode: string;
  grades?: string;
  isNew?: boolean;
};

const IMAGE_ALIASES: Record<string, string> = {
  'research-ai-space-mission-planning': 'research-ai-planetary-exploration',
};

export function toCard(program: Program): CardProgram {
  const imageSlug = IMAGE_ALIASES[program.slug] ?? program.slug;
  return {
    slug: program.slug,
    title: program.name,
    text: program.shortDescription,
    img: `/assets/programs/${imageSlug}.webp`,
    tags: program.subjectCategories,
    category: program.isResearchInternship
      ? 'research'
      : program.learnerCategory,
    level: program.level,
    mode: program.isResearchInternship ? 'Online / Offline' : 'Online',
    grades: program.recommendedAge,
    isNew: program.isNew,
  };
}

export function ProgramCard({ program }: { program: CardProgram }) {
  return (
    <Link
      href={`/programs/${program.slug}`}
      data-testid={`program-card-${program.slug}`}
      className="lift group flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-[#0A1640]/10 bg-white"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={program.img}
          alt={program.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform [transition-duration:1.2s] ease-out group-hover:scale-[1.07]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1640]/55 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#0A1640] backdrop-blur">
            {program.category === 'research' ? 'Deep Research' : program.level}
          </span>
          {program.isNew && (
            <span className="rounded-full bg-[#FF5A1F] px-3 py-1 text-xs font-semibold text-white">
              New Program
            </span>
          )}
        </div>
        <div className="absolute bottom-4 left-4 flex items-center gap-3 text-xs font-medium text-white">
          <span className="flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-current" /> 5.0
          </span>
          <span className="flex items-center gap-1">
            <Monitor className="h-3.5 w-3.5" /> {program.mode}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex flex-wrap gap-x-3 gap-y-1">
          {program.tags.map((tag) => (
            <span
              key={tag}
              className="eyebrow !text-[0.7rem] !tracking-[0.12em] text-[#0047FF]"
            >
              {tag}
            </span>
          ))}
        </div>
        <h3 className="font-display text-xl font-semibold leading-tight text-[#0A1640]">
          {program.title}
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#0A1640]/70">
          {program.text}
        </p>
        {program.grades && (
          <p className="mt-3 text-xs font-semibold text-[#FF5A1F]">
            Recommended: {program.grades}
          </p>
        )}
        <div className="mt-auto flex items-center justify-between pt-6">
          <span className="text-sm font-semibold text-[#0A1640]">
            View program
          </span>
          <span className="grid h-10 w-10 place-items-center rounded-full border border-[#0A1640]/15 transition-all duration-500 group-hover:rotate-45 group-hover:border-[#0047FF] group-hover:bg-[#0047FF] group-hover:text-white">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
