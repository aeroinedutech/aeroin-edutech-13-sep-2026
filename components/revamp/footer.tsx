import Link from 'next/link';
import Image from 'next/image';
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Youtube,
} from 'lucide-react';
import { FOOTER_QUICK_LINKS, LEGAL_LINKS, SITE } from '@/lib/revamp-data';
import { XLogo } from './icons';
import {
  PROFESSIONAL_PROGRAMS,
  RESEARCH_INTERNSHIP_PROGRAMS,
  SCHOOL_PROGRAMS,
} from '@/lib/courses';

const FEATURED_PROFESSIONAL = [
  'rocket-propulsion-cfd',
  'drones-uav-technology',
  'space-robotics',
  'orbital-mechanics-mission-design',
  'aerodynamics-flow-analysis',
  'aerospace-structures',
  'aerospace-design-simulation',
];

const professionalLinks = FEATURED_PROFESSIONAL.map((slug) => {
  const program = PROFESSIONAL_PROGRAMS.find((item) => item.slug === slug);
  return program
    ? { label: program.name, href: `/programs/${program.slug}` }
    : null;
}).filter(Boolean) as { label: string; href: string }[];

const researchLinks = RESEARCH_INTERNSHIP_PROGRAMS.map((program) => ({
  label: program.name.replace(' — Research Internship', ''),
  href: `/programs/${program.slug}`,
}));

const schoolLinks = SCHOOL_PROGRAMS.map((program) => ({
  label: program.name,
  href: `/programs/${program.slug}`,
}));

const socials = [
  { href: SITE.facebook, label: 'facebook', Icon: Facebook },
  { href: SITE.instagram, label: 'instagram', Icon: Instagram },
  { href: SITE.linkedin, label: 'linkedin', Icon: Linkedin },
  { href: SITE.twitter, label: 'X (Twitter)', Icon: XLogo },
  { href: SITE.whatsapp, label: 'whatsapp', Icon: MessageCircle },
  { href: SITE.youtube, label: 'youtube', Icon: Youtube },
];

function FooterLinks({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="eyebrow mb-3 text-orange-300">{title}</p>
      <ul className="space-y-2 text-sm text-white/70">
        {links.map((link) => (
          <li key={link.href + link.label}>
            <Link
              href={link.href}
              className="transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer
      className="noise relative overflow-hidden bg-[#0A1640] text-white"
      data-testid="site-footer"
    >
      <div className="blueprint-dark absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-[#0047FF]/20 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 bottom-0 h-[360px] w-[360px] rounded-full bg-[#FF5A1F]/15 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative container-shell">
        {/* ── Main footer grid ── */}
        <div className="grid gap-8 pb-9 pt-10 lg:grid-cols-12 lg:gap-10 lg:pt-12">
          <div className="lg:col-span-4">
            <Image
              src="/assets/logo.png"
              alt="Aeroin EduTech"
              width={220}
              height={56}
              className="h-10 w-auto"
            />
            <p className="mt-4 max-w-sm font-display text-lg font-semibold leading-snug">
              Learn Space Technology.
              <br />
              Build the Future.
            </p>
            <p className="mt-2 max-w-xs text-[13px] leading-relaxed text-white/60">
              Education and talent-development arm of The Aeroin Group · ISRO
              Registered Space Tutor
            </p>

            <ul className="mt-5 space-y-2 text-sm text-white/70">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  data-testid="footer-email"
                  className="flex items-center gap-2 hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE.tel}`}
                  data-testid="footer-phone"
                  className="flex items-center gap-2 hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a
                  href={SITE.map}
                  target="_blank"
                  rel="noreferrer"
                  data-testid="footer-address"
                  className="flex gap-2 hover:text-white"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {SITE.address.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </span>
                </a>
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap gap-2.5">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  data-testid={`footer-social-${label}`}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/20 transition-colors duration-300 hover:border-[#FF5A1F] hover:bg-[#FF5A1F]"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            <FooterLinks
              title="Quick Links"
              links={FOOTER_QUICK_LINKS.map(([href, label]) => ({
                href,
                label,
              }))}
            />
            <FooterLinks
              title="Professional Programs"
              links={professionalLinks}
            />
            <FooterLinks title="Research Internships" links={researchLinks} />
            <FooterLinks title="School Programs" links={schoolLinks} />
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/15 py-5 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 Aeroin EduTech. All rights reserved. | Empowering education
            through technology.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {LEGAL_LINKS.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className="transition-colors hover:text-white"
              >
                {label}
              </Link>
            ))}
            <span className="hidden h-3 w-px bg-white/20 sm:block" aria-hidden="true" />
            <Link
              href="/admin/login"
              className="transition-colors hover:text-white"
            >
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
