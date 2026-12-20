'use client';

import { ECOSYSTEM, type EcoItem } from '@/lib/revamp-data';
import { SectionHeading } from './ui';

/**
 * Partner logo card.
 *
 * Logos are shown full colour (no grayscale filter) on a white card with
 * generous padding and a fixed aspect ratio, so every mark stays legible
 * regardless of its original dimensions. The organisation name is always
 * visible underneath — recognisability is what makes the section credible.
 */
function LogoCard({ item }: { item: EcoItem }) {
  return (
    <div
      title={item.name}
      className={`flex h-[7.5rem] w-[10.5rem] shrink-0 flex-col items-center justify-center gap-2.5 rounded-2xl border p-4 transition-[transform,border-color,box-shadow] duration-500 sm:h-[8.5rem] sm:w-[12rem] sm:p-5 ${
        item.dark
          ? 'border-[#0A1640] bg-[#0A1640] hover:border-[#0047FF]'
          : 'border-[#0A1640]/10 bg-white shadow-[0_10px_30px_-24px_rgba(10,22,64,0.5)] hover:border-[#0047FF]/40 hover:shadow-[0_18px_45px_-24px_rgba(10,22,64,0.35)]'
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={item.src}
        alt={item.name}
        loading="lazy"
        decoding="async"
        className="max-h-10 w-auto max-w-full object-contain sm:max-h-12"
      />
      <span
        className={`line-clamp-2 text-center text-[10.5px] font-medium leading-4 sm:text-[11px] ${
          item.dark ? 'text-white/80' : 'text-[#0A1640]/65'
        }`}
      >
        {item.name}
      </span>
    </div>
  );
}

function LogoRow({
  category,
  index,
  unit,
}: {
  category: (typeof ECOSYSTEM)[number];
  index: number;
  unit: string;
}) {
  const direction = index % 2 === 1 ? 'right' : 'left';
  const duration = `${Math.max(32, category.items.length * 5)}s`;

  return (
    <div id={`eco-${category.key}`} className="scroll-mt-28">
      <div className="flex items-end justify-between gap-4">
        <h3 className="font-display text-lg font-semibold text-[#0A1640]">
          {category.label}
        </h3>
        <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#0A1640]/45">
          {String(category.items.length).padStart(2, '0')} {unit}
        </span>
      </div>

      <div className="aeroin-marquee-group relative mt-3 overflow-hidden py-3">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#F5F6F2] to-transparent sm:w-20"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#F5F6F2] to-transparent sm:w-20"
          aria-hidden="true"
        />

        <div
          className="aeroin-marquee"
          data-direction={direction}
          style={{ animationDuration: duration }}
        >
          {[0, 1].map((clone) => (
            <ul
              key={clone}
              className="flex shrink-0 gap-3 pr-3"
              aria-hidden={clone === 1}
              data-marquee-clone={clone === 1 ? 'true' : undefined}
            >
              {category.items.map((item, itemIndex) => (
                <li
                  key={`${clone}-${item.name}`}
                  className="aeroin-float"
                  style={{
                    animationDelay: `${(itemIndex % 6) * 0.5}s`,
                    animationDuration: `${6.5 + (itemIndex % 4) * 0.8}s`,
                  }}
                >
                  <LogoCard item={item} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Ecosystem({ index = '04' }: { index?: string }) {
  const totalOrganisations = ECOSYSTEM.reduce(
    (sum, category) => sum + category.items.length,
    0,
  );

  return (
    <section
      className="relative overflow-hidden bg-[#F5F6F2] py-24 lg:py-32"
      aria-label="Partners and collaborations"
      data-testid="ecosystem-section"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-50 [background-image:radial-gradient(rgba(10,22,64,0.10)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_50%_0%,black,transparent_72%)]"
        aria-hidden="true"
      />

      <div className="relative container-shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index={index}
            eyebrow="Partners & collaborations"
            title={
              <>
                The ecosystem{' '}
                <span className="text-[#0047FF]">behind your learning.</span>
              </>
            }
            text="Institutions, companies and universities we have signed MoUs with, delivered programs for, or worked alongside. Every row keeps moving — hover to pause and read."
          />

          <p className="shrink-0 rounded-full border border-[#0A1640]/10 bg-white px-4 py-2 text-xs font-medium text-[#0A1640]/65 lg:mb-1">
            <span className="font-display text-base font-semibold text-[#0A1640]">
              {totalOrganisations}
            </span>{' '}
            organisations
          </p>
        </div>

        <nav
          className="mt-8 flex flex-wrap gap-2"
          aria-label="Jump to a partner category"
        >
          {ECOSYSTEM.map((category) => (
            <a
              key={category.key}
              href={`#eco-${category.key}`}
              data-testid={`ecosystem-tab-${category.key}`}
              className="group inline-flex items-center gap-2 rounded-full border border-[#0A1640]/10 bg-white px-4 py-2 text-sm font-medium text-[#0A1640] transition-colors duration-300 hover:border-[#0047FF] hover:bg-[#0047FF] hover:text-white"
            >
              {category.label}
              <span className="font-mono-tech text-xs text-[#0A1640]/40 transition-colors group-hover:text-white/70">
                {category.items.length}
              </span>
            </a>
          ))}
        </nav>

        <div className="mt-10 space-y-10">
          {ECOSYSTEM.map((category, index) => (
            <LogoRow
              key={category.key}
              category={category}
              index={index}
              unit={
                category.key === 'mou'
                  ? 'institutions'
                  : category.key === 'universities'
                    ? 'universities'
                    : category.key === 'schools'
                      ? 'schools'
                      : 'organisations'
              }
            />
          ))}
        </div>

        <p className="mt-12 max-w-3xl text-xs leading-relaxed text-[#0A1640]/55">
          Institution and company names are shown to acknowledge collaborations
          and programs delivered. All logos remain the property of their
          respective organisations.
        </p>
      </div>
    </section>
  );
}
