import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import * as Accordion from '@radix-ui/react-accordion';
import {
  ArrowLeft,
  Award,
  Check,
  ChevronDown,
  Monitor,
  ShieldCheck,
  Star,
  Target,
  Wrench,
} from 'lucide-react';
import {
  ALL_PROGRAMS_WITH_RESEARCH,
  getProgramBySlug,
} from '@/lib/courses';
import { PRICING_TIERS, formatINR } from '@/lib/pricing';
import { whatsappLink } from '@/lib/enquiry';
import { RESEARCH_CONTENT } from '@/lib/revamp-data';
import { breadcrumbJsonLd, courseJsonLd, pageMetadata } from '@/lib/seo';
import { HeadlineLines, Reveal, SectionHeading } from '@/components/revamp/ui';
import { ProgramCard, toCard } from '@/components/revamp/program-card';

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return ALL_PROGRAMS_WITH_RESEARCH.map((program) => ({
    slug: program.slug,
  }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const program = getProgramBySlug(params.slug);
  if (!program) {
    return {
      title: 'Program Not Found | Aeroin EduTech',
      robots: { index: false, follow: true },
    };
  }
  return pageMetadata({
    title: `${program.name} | Aeroin EduTech`,
    description: program.shortDescription,
    path: `/programs/${program.slug}`,
    keywords: program.subjectCategories.map((subject) => `${subject} program`),
  });
}

const CATEGORY_LABEL: Record<string, string> = {
  professional: 'College Students & Working Professionals',
  school: 'School Students',
  research: 'Research Internship',
};

function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-5 space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-sm text-[#0A1640]/85">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0047FF]" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function EnrollLink({
  href,
  children,
  testId,
  className = '',
}: {
  href: string;
  children: React.ReactNode;
  testId?: string;
  className?: string;
}) {
  const external = href.startsWith('http');
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      data-testid={testId}
      className={`inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-colors duration-300 ${className}`}
    >
      {children}
    </a>
  );
}

export default function ProgramDetailPage({ params }: PageProps) {
  const program = getProgramBySlug(params.slug);
  if (!program) notFound();

  const card = toCard(program);
  const isResearch = program.isResearchInternship === true;
  const category = isResearch ? 'research' : program.learnerCategory;
  const customPricing = program.customPricing;
  const mode = program.learningMode ?? (isResearch ? 'Online / Offline' : 'Online');
  const demoMessage = `Hello Aeroin EduTech Team, I would like to book a free demo session for "${program.name}". Please share the available demo session schedule and details.`;
  const paymentHref =
    program.paymentLink ?? '/contact?type=Program%20Enrollment';

  const related = ALL_PROGRAMS_WITH_RESEARCH.filter(
    (item) => item.slug !== program.slug && (isResearch
      ? item.isResearchInternship
      : item.learnerCategory === program.learnerCategory),
  ).slice(0, 4);

  return (
    <div data-testid="program-detail-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            courseJsonLd({
              name: program.name,
              description: program.shortDescription,
              slug: program.slug,
              price: isResearch
                ? PRICING_TIERS[4].amount
                : customPricing?.amount,
              mode,
              duration: isResearch ? '3 Months' : customPricing?.duration,
            }),
            breadcrumbJsonLd([
              { name: 'Home', path: '/' },
              {
                name: isResearch ? 'Research Internship' : 'Programs',
                path: isResearch ? '/research-internship' : '/programs',
              },
              { name: program.name, path: `/programs/${program.slug}` },
            ]),
          ]),
        }}
      />
      <section className="relative overflow-hidden pb-16 pt-32 sm:pt-40">
        <div className="blueprint absolute inset-0 opacity-70" />
        <div className="relative grid grid-cols-1 container-shell gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Link
              href={isResearch ? '/research-internship' : '/programs'}
              data-testid="program-back-link"
              className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#0A1640]/70 hover:text-[#0047FF]"
            >
              <ArrowLeft className="h-4 w-4" /> Back to{' '}
              {isResearch ? 'Research Internship' : 'Programs'}
            </Link>

            <div className="mb-5 flex flex-wrap gap-2">
              <span className="eyebrow rounded-full bg-[#0A1640] px-3 py-1 !text-[0.7rem] text-white">
                {CATEGORY_LABEL[category]}
              </span>
              <span className="eyebrow rounded-full bg-[#0047FF]/10 px-3 py-1 !text-[0.7rem] text-[#0047FF]">
                {program.level}
              </span>
              {program.isNew && (
                <span className="eyebrow rounded-full bg-[#FF5A1F] px-3 py-1 !text-[0.7rem] text-white">
                  New Program
                </span>
              )}
              {program.recommendedAge && (
                <span className="eyebrow rounded-full bg-[#FF5A1F]/10 px-3 py-1 !text-[0.7rem] text-[#C2410C]">
                  {program.recommendedAge}
                </span>
              )}
            </div>

            <h1
              className="font-display text-4xl font-semibold leading-[1] text-[#0A1640] sm:text-5xl lg:text-6xl"
              data-testid="program-title"
            >
              <HeadlineLines lines={[program.name]} />
            </h1>

            <div className="mt-6 flex flex-wrap gap-5 text-sm font-medium text-[#0A1640]/80">
              <span className="flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-[#FF5A1F] text-[#FF5A1F]" /> 5.0
                Rating
              </span>
              <span className="flex items-center gap-1.5">
                <Monitor className="h-4 w-4 text-[#0047FF]" /> Mode: {mode}
              </span>
            </div>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#0A1640]/75 md:text-lg">
              {program.shortDescription}
            </p>

            {program.internshipFocus && (
              <div className="mt-6 rounded-2xl border-l-4 border-[#FF5A1F] bg-white p-5">
                <p className="eyebrow flex items-center gap-2 !text-[0.7rem] text-[#FF5A1F]">
                  <Target className="h-3.5 w-3.5" /> Internship Focus
                </p>
                <p className="mt-2 text-sm text-[#0A1640]/85">
                  {program.internshipFocus}
                </p>
              </div>
            )}

            <div className="mt-8">
              {isResearch ? (
                <EnrollLink
                  href={paymentHref}
                  testId="program-apply-btn"
                  className="bg-[#FF5A1F] text-white hover:bg-[#0A1640]"
                >
                  Apply for Research Internship
                </EnrollLink>
              ) : (
                <a
                  href="#pricing"
                  data-testid="program-enroll-now"
                  className="inline-flex rounded-full bg-[#0047FF] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0A1640]"
                >
                  Enroll Now
                </a>
              )}
            </div>
          </div>

          <div className="clip-notch aspect-[4/3] overflow-hidden bg-[#0A1640]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={card.img}
              alt={program.name}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {isResearch && (
        <section className="container-shell pb-16">
          <SectionHeading
            index="—"
            eyebrow="Research Internship Structure"
            title="A 6-phase research pathway."
          />
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {RESEARCH_CONTENT.structure.map(([title, text], index) => (
              <Reveal key={title} delay={(index % 3) * 0.05}>
                <div className="h-full rounded-[1.4rem] border border-[#0A1640]/10 bg-white p-6">
                  <span className="font-mono-tech text-xs text-[#FF5A1F]">
                    PHASE {index + 1}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold text-[#0A1640]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm text-[#0A1640]/70">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-5 text-xs text-[#0A1640]/65">
            {RESEARCH_CONTENT.note}
          </p>
        </section>
      )}

      <section className="grid grid-cols-1 container-shell gap-12 pb-20 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-12">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold text-[#0A1640]">
              Program Overview
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#0A1640]/80">
              {program.description}
            </p>
          </Reveal>

          <Reveal>
            <h2 className="font-display text-3xl font-semibold text-[#0A1640]">
              What You Will Learn
            </h2>
            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              {program.topics.map((topic) => (
                <span
                  key={topic}
                  className="flex items-center gap-2 rounded-xl border border-[#0A1640]/10 bg-white px-4 py-3 text-sm font-medium text-[#0A1640]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A1F]" />
                  {topic}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <h2 className="font-display text-3xl font-semibold text-[#0A1640]">
              Curriculum
            </h2>
            <Accordion.Root
              type="single"
              collapsible
              defaultValue="module-0"
              className="mt-5 space-y-2"
              data-testid="program-curriculum"
            >
              {program.curriculum.map((module, index) => (
                <Accordion.Item
                  key={module.title}
                  value={`module-${index}`}
                  className="rounded-xl border border-[#0A1640]/10 bg-white px-5"
                >
                  <Accordion.Header>
                    <Accordion.Trigger
                      data-testid={`curriculum-module-${index}`}
                      className="group flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-medium"
                    >
                      <span className="flex items-center gap-3">
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#0047FF]/10 font-mono-tech text-xs text-[#0047FF]">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="font-semibold text-[#0A1640]">
                          {module.title}
                        </span>
                      </span>
                      <ChevronDown className="h-4 w-4 shrink-0 text-[#0A1640]/50 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="overflow-hidden text-sm">
                    <ul className="space-y-1.5 pb-4 pl-11">
                      {module.topics.map((topic) => (
                        <li
                          key={topic}
                          className="flex gap-2 text-sm text-[#0A1640]/75"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0047FF]" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </Reveal>
        </div>

        <div className="space-y-4 lg:sticky lg:top-28 lg:self-start">
          <Reveal className="rounded-[1.4rem] bg-[#0A1640] p-7 text-white">
            <Wrench className="h-5 w-5 text-orange-300" />
            <h3 className="mt-4 font-display text-xl font-semibold">
              {isResearch ? 'Research Project' : 'Practical Project'}
            </h3>
            <p className="mt-2 text-sm text-white/80">
              {program.practicalProject}
            </p>
          </Reveal>

          <Reveal className="rounded-[1.4rem] border border-[#0A1640]/10 bg-white p-7">
            <h3 className="font-display text-xl font-semibold text-[#0A1640]">
              Who Should Join?
            </h3>
            <CheckList items={program.whoShouldJoin} />
          </Reveal>

          <Reveal className="rounded-[1.4rem] border border-[#0A1640]/10 bg-white p-7">
            <h3 className="font-display text-xl font-semibold text-[#0A1640]">
              Skills You Will Gain
            </h3>
            <CheckList items={program.skills} />
          </Reveal>

          <Reveal className="rounded-[1.4rem] border border-[#FF5A1F]/30 bg-[#FF5A1F]/5 p-7">
            <Award className="h-5 w-5 text-[#FF5A1F]" />
            <h3 className="mt-3 font-display text-xl font-semibold text-[#0A1640]">
              Certification
            </h3>
            <p className="mt-2 text-sm text-[#0A1640]/80">
              {program.certification}
            </p>
          </Reveal>
        </div>
      </section>

      <section
        id="pricing"
        className="scroll-mt-24 bg-[#EEF0EA] py-20"
        data-testid="program-pricing"
      >
        <div className="container-shell">
          <SectionHeading
            index="₹"
            eyebrow={
              isResearch
                ? 'Research Internship'
                : customPricing
                  ? 'Program Fee'
                  : 'Choose Your Program Duration'
            }
            title={
              isResearch
                ? '3-Month Deep Research Program'
                : customPricing
                  ? `${customPricing.duration} · ${customPricing.schedule ?? ''}`
                  : 'Choose Your Program Duration'
            }
            text={!isResearch && !customPricing ? 'All prices inclusive of GST.' : undefined}
          />

          <div className="mt-12">
            {(isResearch || customPricing) && (
              <div className="mx-auto max-w-xl">
                <Reveal>
                  <div
                    className="rounded-[1.8rem] border-2 border-[#0047FF] bg-white p-8 text-center sm:p-10"
                    data-testid="program-single-fee"
                  >
                    <p className="eyebrow text-[#FF5A1F]">
                      {isResearch ? 'Research Internship' : 'Program Fee'}
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-[#0A1640]">
                      {isResearch
                        ? '3-Month Deep Research Program'
                        : `${customPricing?.duration} · ${customPricing?.schedule ?? ''}`}
                    </h3>
                    <p className="mt-2 text-sm text-[#0A1640]/70">
                      {isResearch ? '3 Months' : customPricing?.duration}
                    </p>
                    <p className="mt-6 font-display text-5xl font-semibold text-[#0047FF]">
                      {formatINR(
                        isResearch
                          ? PRICING_TIERS[4].amount
                          : (customPricing?.amount ?? 0),
                      )}
                    </p>
                    <p className="mt-1 text-xs text-[#0A1640]/60">
                      Inclusive of GST
                    </p>
                    <div className="mt-6 text-left">
                      {isResearch ? (
                        <>
                          <p className="eyebrow !text-[0.7rem] text-[#0A1640]/60">
                            Includes
                          </p>
                          <CheckList items={RESEARCH_CONTENT.includes} />
                        </>
                      ) : (
                        <p className="text-sm text-[#0A1640]/80">
                          <span className="font-semibold">Schedule:</span>{' '}
                          {customPricing?.schedule}
                        </p>
                      )}
                    </div>
                    <EnrollLink
                      href={paymentHref}
                      testId="program-single-enroll"
                      className="mt-8 w-full bg-[#0047FF] text-white hover:bg-[#0A1640]"
                    >
                      {isResearch
                        ? 'Apply for Research Internship'
                        : `Enroll — ${customPricing?.duration}`}
                    </EnrollLink>
                    <p className="mt-6 flex items-center justify-center gap-2 text-xs text-[#0A1640]/65">
                      <ShieldCheck className="h-4 w-4 text-[#0047FF]" /> Secure
                      payment powered by Razorpay. No registration required.
                    </p>
                  </div>
                </Reveal>
              </div>
            )}
          </div>

          {!isResearch && !customPricing && (
            <>
              <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                {PRICING_TIERS.map((tier, index) => {
                  const popular = tier.popular;
                  const demo = tier.isFreeDemo;
                  return (
                    <Reveal key={tier.id} delay={index * 0.06} className="h-full">
                      <div
                        className={`relative flex h-full flex-col rounded-[1.4rem] border p-6 ${
                          popular
                            ? 'border-[#0047FF] bg-[#0047FF] text-white'
                            : 'border-[#0A1640]/10 bg-white text-[#0A1640]'
                        }`}
                        data-testid={`price-tier-${index}`}
                      >
                        {popular && (
                          <span className="absolute -top-3 right-5 rounded-full bg-[#FF5A1F] px-3 py-1 text-xs font-semibold text-white">
                            Popular
                          </span>
                        )}
                        <p className="font-semibold">{tier.programType}</p>
                        <p
                          className={`text-sm ${
                            popular ? 'text-white/80' : 'text-[#0A1640]/65'
                          }`}
                        >
                          {tier.duration}
                        </p>
                        <p className="mt-5 font-display text-3xl font-semibold">
                          {demo && (
                            <span
                              className={`mr-2 text-lg line-through ${
                                popular
                                  ? 'text-white/60'
                                  : 'text-[#0A1640]/45'
                              }`}
                            >
                              ₹499
                            </span>
                          )}
                          {demo ? 'Free' : formatINR(tier.amount)}
                        </p>
                        <p
                          className={`mb-6 mt-3 text-sm ${
                            popular ? 'text-white/85' : 'text-[#0A1640]/75'
                          }`}
                        >
                          {tier.learningStructure}
                        </p>
                        <EnrollLink
                          href={demo ? whatsappLink(demoMessage) : paymentHref}
                          testId={`price-tier-${index}-btn`}
                          className={`mt-auto ${
                            popular
                              ? 'bg-white text-[#0047FF] hover:bg-[#0A1640] hover:text-white'
                              : demo
                                ? 'bg-[#FF5A1F] text-white hover:bg-[#0A1640]'
                                : 'bg-[#0A1640] text-white hover:bg-[#0047FF]'
                          }`}
                        >
                          {demo ? 'Book Free Demo' : `Enroll — ${tier.duration}`}
                        </EnrollLink>
                      </div>
                    </Reveal>
                  );
                })}
              </div>

              <p className="mt-6 flex items-center gap-2 text-xs text-[#0A1640]/65">
                <ShieldCheck className="h-4 w-4 text-[#0047FF]" /> Secure
                payment powered by Razorpay. No registration required.
              </p>

              <div className="mt-16">
                <h3 className="font-display text-2xl font-semibold text-[#0A1640]">
                  Learning Progression
                </h3>
                <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                  {PRICING_TIERS.map((tier, index) => (
                    <li
                      key={tier.id}
                      className="rounded-xl border border-[#0A1640]/10 bg-white p-4"
                    >
                      <span className="grid h-7 w-7 place-items-center rounded-full bg-[#0047FF] font-mono-tech text-xs text-white">
                        {index + 1}
                      </span>
                      <p className="mt-3 text-sm font-semibold text-[#0A1640]">
                        {tier.programType}
                      </p>
                      <p className="text-xs text-[#0A1640]/65">
                        {tier.duration} · {tier.learningStructure}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </>
          )}
        </div>
      </section>

      <section className="container-shell py-24">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading
            index="→"
            eyebrow="Keep exploring"
            title="Related Programs"
          />
          <Link
            href="/contact"
            data-testid="program-questions-link"
            className="text-sm font-semibold text-[#0047FF] underline underline-offset-4"
          >
            Have questions? Send us an enquiry
          </Link>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {related.map((item) => (
            <ProgramCard key={item.slug} program={toCard(item)} />
          ))}
        </div>
      </section>
    </div>
  );
}
