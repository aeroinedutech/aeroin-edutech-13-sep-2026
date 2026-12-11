import { PageHero } from './page-hero';
import { Reveal } from './ui';
import type { LegalDocument } from '@/lib/legal';

export function LegalPage({
  kind,
  document,
}: {
  kind: 'terms' | 'privacy' | 'refund';
  document: LegalDocument;
}) {
  return (
    <div data-testid={`legal-${kind}-page`}>
      <PageHero testId={`legal-${kind}-hero`} eyebrow="/ Legal" lines={[document.title]} />
      <section className="mx-auto max-w-4xl space-y-4 px-6 pb-28 sm:px-10">
        {document.sections.map(([title, paragraphs, bullets]) => (
          <Reveal
            key={title}
            className="rounded-[1.4rem] border border-[#0A1640]/10 bg-white p-7 sm:p-9"
          >
            <h2 className="font-display text-2xl font-semibold text-[#0A1640]">
              {title}
            </h2>
            {paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-3 text-sm leading-relaxed text-[#0A1640]/80 md:text-base"
              >
                {paragraph}
              </p>
            ))}
            {bullets && (
              <ul className="mt-3 space-y-2">
                {bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex gap-2 text-sm text-[#0A1640]/80 md:text-base"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0047FF]" />
                    {bullet}
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        ))}
      </section>
    </div>
  );
}
