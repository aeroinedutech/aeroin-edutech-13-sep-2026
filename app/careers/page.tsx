import { MessageCircle } from 'lucide-react';
import { PageHero } from '@/components/revamp/page-hero';
import { Reveal, SectionHeading } from '@/components/revamp/ui';
import { CAREERS_CONTENT, SITE } from '@/lib/revamp-data';

export const metadata = {
  title: 'Careers | Aeroin EduTech',
  description:
    'Build your career in aerospace and space technology with Aeroin EduTech. View current openings for Technical Trainer, Tutor and Project Associate.',
};

function mailto(subject: string) {
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`;
}

function EmailCvButton({
  subject,
  label = 'Email Your CV',
  testId,
  light = false,
}: {
  subject: string;
  label?: string;
  testId?: string;
  light?: boolean;
}) {
  return (
    <a
      href={mailto(subject)}
      data-testid={testId}
      className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors duration-300 ${
        light
          ? 'bg-white text-[#0A1640] hover:bg-[#FF5A1F] hover:text-white'
          : 'bg-[#0047FF] text-white hover:bg-[#0A1640]'
      }`}
    >
      <MessageCircle className="h-4 w-4" /> {label}
    </a>
  );
}

function BulletList({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <div>
      <p className="eyebrow mb-3 !text-[0.7rem] text-[#0A1640]/60">{title}</p>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-sm text-[#0A1640]/85">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5A1F]" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CareersPage() {
  return (
    <div data-testid="careers-page">
      <PageHero
        testId="careers-hero"
        eyebrow="/ Careers · We're Hiring"
        lines={[
          'Build Your Career in',
          <span key="aerospace" className="text-[#0047FF]">
            Aerospace & Space Technology
          </span>,
        ]}
        text="Join Aeroin EduTech and help shape the next generation of aerospace, space technology, and STEM professionals."
      >
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-[#0A1640]/70">
          {CAREERS_CONTENT.intro}
        </p>
        <a
          href="#openings"
          data-testid="careers-view-openings"
          className="mt-8 inline-flex rounded-full bg-[#FF5A1F] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0A1640]"
        >
          View Open Positions
        </a>
      </PageHero>

      <section
        id="openings"
        className="mx-auto max-w-7xl scroll-mt-28 px-6 pb-20 sm:px-10"
      >
        <SectionHeading
          index="01"
          eyebrow="We're Hiring"
          title="Current Openings"
          text="We are currently looking for motivated individuals for the following positions."
        />
        <div className="mt-12 space-y-5">
          {CAREERS_CONTENT.jobs.map((job, index) => (
            <Reveal key={job.short}>
              <article
                className="rounded-[1.8rem] border border-[#0A1640]/10 bg-white p-7 sm:p-10"
                data-testid={`career-job-${index}`}
              >
                <div className="flex flex-col justify-between gap-5 border-b border-[#0A1640]/10 pb-6 sm:flex-row sm:items-center">
                  <div>
                    <p className="font-mono-tech text-xs text-[#FF5A1F]">
                      0{index + 1} · {job.short}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-[#0A1640] sm:text-3xl">
                      {job.title}
                    </h3>
                  </div>
                  <EmailCvButton
                    subject={`Application – ${job.short} – [Your Name]`}
                    testId={`career-job-${index}-apply`}
                  />
                </div>
                <p className="eyebrow mt-6 !text-[0.7rem] text-[#0A1640]/60">
                  About the Role
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#0A1640]/80">
                  {job.about}
                </p>
                <div className="mt-8 grid gap-8 md:grid-cols-2">
                  <BulletList title="Key Responsibilities" items={job.resp} />
                  <BulletList title="Preferred Background" items={job.bg} />
                </div>
                <div className="mt-8 rounded-2xl bg-[#F5F6F2] p-5">
                  <p className="text-sm font-semibold text-[#0A1640]">
                    How to Apply
                  </p>
                  <p className="mt-1 text-sm text-[#0A1640]/75">
                    Send your updated CV/resume with the subject:{' '}
                    <span className="font-mono-tech text-[#0047FF]">
                      Application – {job.short} – [Your Name]
                    </span>
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 pb-20 sm:px-10 lg:grid-cols-2">
        <div>
          <SectionHeading
            index="02"
            eyebrow="Application Instructions"
            title="Interested in Joining Aeroin EduTech?"
            text="If you are passionate about aerospace, space technology, engineering, STEM education, teaching, or technical projects, we would be happy to hear from you."
          />
        </div>
        <Reveal className="rounded-[1.8rem] border border-[#0A1640]/10 bg-white p-8">
          <p className="text-sm font-semibold text-[#0A1640]">
            Please send the following to our recruitment email:
          </p>
          <ol className="mt-5 space-y-3">
            {CAREERS_CONTENT.steps.map((step, index) => (
              <li
                key={step}
                className="flex items-center gap-4 text-sm text-[#0A1640]/85"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#0A1640] font-mono-tech text-xs text-white">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <p className="eyebrow mt-8 !text-[0.7rem] text-[#0A1640]/60">
            Email Subject Format
          </p>
          <p className="mt-1 font-mono-tech text-sm text-[#0047FF]">
            Application – [Position Name] – [Your Name]
          </p>
          <p className="eyebrow mt-6 !text-[0.7rem] text-[#0A1640]/60">
            Recruitment Email
          </p>
          <a
            href={`mailto:${SITE.email}`}
            className="mt-1 block font-display text-xl font-semibold text-[#0A1640]"
          >
            {SITE.email}
          </a>
          <div className="mt-6">
            <EmailCvButton
              subject="Application – [Position Name] – [Your Name]"
              label="Send Your Application"
              testId="careers-send-application"
            />
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 sm:px-10">
        <Reveal className="flex flex-col justify-between gap-6 rounded-[1.8rem] bg-[#0047FF] p-8 text-white sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h3 className="font-display text-3xl font-semibold">
              Don&apos;t See a Suitable Opening?
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/85">
              We are always interested in connecting with talented individuals
              who are passionate about aerospace engineering, space technology,
              STEM education, research, innovation, and student development.
              Even if your specific profile does not match the current openings,
              you can still share your CV with us for future opportunities.
            </p>
          </div>
          <EmailCvButton
            subject="CV – Future Opportunities – [Your Name]"
            label="Send Your CV"
            testId="careers-send-cv"
            light
          />
        </Reveal>
      </section>

      <section className="px-3 py-3 sm:px-6 sm:py-6">
        <div className="clip-notch relative overflow-hidden bg-[#0A1640] px-6 py-20 sm:px-16 lg:py-28">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/gallery/g1.webp"
            alt="Team collaborating in a workshop"
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1640] via-[#0A1640]/80 to-transparent" />
          <Reveal className="relative max-w-2xl">
            <p className="eyebrow text-orange-300">
              Learn. Build. Innovate. Inspire.
            </p>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.02] text-white sm:text-6xl">
              Be Part of the Future of Aerospace Education
            </h2>
            <p className="mt-5 text-white/80">
              Join Aeroin EduTech and contribute to creating practical,
              accessible, and industry-oriented aerospace and STEM learning
              experiences.
            </p>
            <a
              href="#openings"
              data-testid="careers-explore-openings"
              className="mt-8 inline-flex rounded-full bg-[#FF5A1F] px-6 py-3 text-sm font-semibold text-white hover:bg-white hover:text-[#0A1640]"
            >
              Explore Open Positions
            </a>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
