import { Check, Clock, Mail, MessageCircle, Users } from 'lucide-react';
import { PageHero } from './page-hero';
import { Reveal, SectionHeading } from './ui';
import { SITE } from '@/lib/revamp-data';
import type { OfferingData, OfferingItem } from '@/lib/offerings';

function waLink(message: string) {
  return `${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

function mailLink(subject: string, body?: string) {
  return `mailto:${SITE.email}?subject=${encodeURIComponent(
    subject,
  )}${body ? `&body=${encodeURIComponent(body)}` : ''}`;
}

function EnquireButtons({
  message,
  subject,
  body,
  testId,
  dark = false,
  className = '',
}: {
  message: string;
  subject: string;
  body?: string;
  testId: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a
        href={waLink(message)}
        target="_blank"
        rel="noreferrer"
        data-testid={`${testId}-whatsapp`}
        className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-[#0A1640] transition-transform duration-300 hover:-translate-y-0.5"
      >
        <MessageCircle className="h-4 w-4" /> Enquire on WhatsApp
      </a>
      <a
        href={mailLink(subject, body ?? message)}
        data-testid={`${testId}-email`}
        className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition-colors duration-300 ${
          dark
            ? 'border-white/30 text-white hover:bg-white hover:text-[#0A1640]'
            : 'border-[#0A1640]/20 text-[#0A1640] hover:bg-[#0A1640] hover:text-white'
        }`}
      >
        <Mail className="h-4 w-4" /> Enquire via Email
      </a>
    </div>
  );
}

const META_ICONS = [Clock, Users, MessageCircle];

function ItemCard({
  item,
  index,
  label,
  message,
}: {
  item: OfferingItem;
  index: number;
  label?: string;
  message: (name: string) => string;
}) {
  return (
    <Reveal delay={(index % 2) * 0.08} className="h-full">
      <article
        className="lift flex h-full flex-col rounded-[1.6rem] border border-[#0A1640]/10 bg-white p-7 sm:p-9"
        data-testid={`offering-item-${index}`}
      >
        <span className="font-mono-tech text-xs text-[#FF5A1F]">
          0{index + 1}
        </span>
        <h3 className="mt-4 font-display text-2xl font-semibold leading-tight text-[#0A1640] sm:text-3xl">
          {item.name}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#0A1640]/75">
          {item.text}
        </p>
        {item.meta && (
          <div className="mt-5 flex flex-wrap gap-2">
            {item.meta.map((meta, metaIndex) => {
              const Icon = META_ICONS[metaIndex] ?? Clock;
              return (
                <span
                  key={meta}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0047FF]/10 px-3 py-1.5 text-xs font-semibold text-[#0047FF]"
                >
                  <Icon className="h-3.5 w-3.5" />
                  {meta}
                </span>
              );
            })}
          </div>
        )}
        {label && (
          <p className="eyebrow mt-6 !text-[0.7rem] text-[#0A1640]/60">
            {label}
          </p>
        )}
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {item.points.map((point) => (
            <li key={point} className="flex gap-2 text-sm text-[#0A1640]/85">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0047FF]" />
              {point}
            </li>
          ))}
        </ul>
        <EnquireButtons
          message={message(item.name)}
          subject={`Enquiry – ${item.name}`}
          testId={`offering-item-${index}`}
          className="mt-auto pt-8"
        />
      </article>
    </Reveal>
  );
}

export function OfferingPage({ data }: { data: OfferingData }) {
  return (
    <div data-testid={`${data.slug}-page`}>
      <PageHero
        testId={`${data.slug}-hero`}
        eyebrow={`/ What We Offer · ${data.eyebrow}`}
        lines={data.lines.map((line, index) =>
          index === data.lines.length - 1 ? (
            <span key={line} className="text-[#0047FF]">
              {line}
            </span>
          ) : (
            line
          ),
        )}
        text={data.intro}
      >
        {data.sub && (
          <p className="mt-6 font-display text-xl font-semibold text-[#FF5A1F]">
            {data.sub}
          </p>
        )}
      </PageHero>

      {data.about && (
        <section className="mx-auto grid max-w-7xl gap-10 px-6 pb-20 sm:px-10 lg:grid-cols-2">
          <SectionHeading
            index="01"
            eyebrow="Overview"
            title={data.about.title}
          />
          <Reveal className="text-base leading-relaxed text-[#0A1640]/75 md:text-lg">
            {data.about.text}
          </Reveal>
        </section>
      )}

      {data.features && (
        <section className="mx-auto max-w-7xl px-6 pb-20 sm:px-10">
          <SectionHeading
            index="02"
            eyebrow={data.featuresTitle ?? 'Key Features'}
            title={data.featuresTitle ?? 'Key Features'}
          />
          <div className="mt-12 grid border-l border-t border-[#0A1640]/10 sm:grid-cols-2 lg:grid-cols-3">
            {data.features.map(([title, text], index) => (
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
      )}

      {data.chips && (
        <section
          className="mx-auto max-w-7xl px-6 pb-20 sm:px-10"
          data-testid="offering-chips"
        >
          <SectionHeading
            index="01"
            eyebrow={data.chipsTitle ?? 'Key Areas'}
            title={data.chipsTitle ?? 'Key Areas'}
          />
          <div className="mt-10 flex flex-wrap gap-3">
            {data.chips.map((chip, index) => (
              <Reveal key={chip} delay={(index % 6) * 0.04}>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#0A1640]/10 bg-white px-5 py-3 text-sm font-semibold text-[#0A1640] transition-colors duration-300 hover:border-[#0047FF] hover:text-[#0047FF]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A1F]" />
                  {chip}
                </span>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {data.audience && (
        <section className="mx-auto max-w-7xl px-6 pb-20 sm:px-10">
          <SectionHeading
            index="02"
            eyebrow={data.audienceTitle ?? 'Who Can Participate?'}
            title={data.audienceTitle ?? 'Who Can Participate?'}
          />
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3">
            {data.audience.map((audience, index) => (
              <Reveal key={audience} delay={index * 0.05}>
                <div className="lift rounded-[1.4rem] border border-[#0A1640]/10 bg-white p-6">
                  <Users className="h-5 w-5 text-[#0047FF]" />
                  <p className="mt-4 font-display text-lg font-semibold text-[#0A1640]">
                    {audience}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {data.items && (
        <section className="bg-[#EEF0EA] py-20">
          <div className="mx-auto max-w-7xl px-6 sm:px-10">
            <SectionHeading
              index="03"
              eyebrow={data.listTitle ?? 'Programs'}
              title={data.listTitle ?? 'Programs'}
            />
            <div className="mt-12 grid gap-5 lg:grid-cols-2">
              {data.items.map((item, index) => (
                <ItemCard
                  key={item.name}
                  item={item}
                  index={index}
                  label={data.listLabel}
                  message={data.message}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {data.gallery && (
        <section
          className="mx-auto max-w-7xl px-6 py-20 sm:px-10"
          data-testid="offering-gallery"
        >
          <SectionHeading
            index="04"
            eyebrow={data.gallery.eyebrow}
            title={data.gallery.title}
            text={data.gallery.text}
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.gallery.items.map((item, index) => (
              <Reveal key={item.src} delay={(index % 3) * 0.06}>
                <figure
                  className="group relative aspect-[4/3] overflow-hidden rounded-[1.4rem] bg-[#0A1640]"
                  data-testid={`offering-gallery-${index}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform [transition-duration:1.2s] group-hover:scale-110"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A1640]/95 via-[#0A1640]/60 to-transparent p-5 text-white">
                    <p className="text-sm font-semibold">{item.title}</p>
                    {item.desc && (
                      <p className="mt-1 text-xs text-white/80">{item.desc}</p>
                    )}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <section className="px-3 py-3 sm:px-6 sm:py-6" data-testid="offering-cta">
        <div className="clip-notch noise relative overflow-hidden bg-[#0A1640] px-6 py-20 sm:px-16 lg:py-28">
          {data.cta.img && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={data.cta.img}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover opacity-40"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1640] via-[#0A1640]/85 to-[#0A1640]/30" />
          <Reveal className="relative max-w-2xl">
            <h2 className="font-display text-4xl font-semibold leading-[1.02] text-white sm:text-5xl lg:text-6xl">
              {data.cta.title}
            </h2>
            <p className="mt-5 text-base text-white/80 md:text-lg">
              {data.cta.text}
            </p>
            <EnquireButtons
              dark
              message={data.cta.message}
              subject={data.cta.subject}
              body={data.cta.body}
              testId="offering-cta"
              className="mt-10"
            />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
