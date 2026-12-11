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
import {
  FOOTER_QUICK_LINKS,
  LEGAL_LINKS,
  SITE,
} from '@/lib/revamp-data';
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
      <p className="eyebrow mb-5 text-orange-300">{title}</p>
      <ul className="space-y-2.5 text-sm text-white/75">
        {links.map((link) => (
          <li key={link.href + link.label}>
            <Link href={link.href} className="transition-colors hover:text-white">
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
      <div className="blueprint-dark absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-6 pb-10 pt-20 sm:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2.7fr]">
          <div>
            <Image
              src="/assets/logo.png"
              alt="Aeroin EduTech"
              width={220}
              height={56}
              className="h-14 w-auto"
            />
            <p className="mt-6 font-display text-2xl font-semibold leading-tight">
              Learn Space Technology.
              <br />
              Build the Future.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-white/75">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  data-testid="footer-email"
                  className="flex items-center gap-2 hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE.tel}`}
                  data-testid="footer-phone"
                  className="flex items-center gap-2 hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0" />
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
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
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
            <div className="mt-6 flex flex-wrap gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  data-testid={`footer-social-${label}`}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/20 transition-colors duration-300 hover:border-[#FF5A1F] hover:bg-[#FF5A1F]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
            <FooterLinks
              title="Quick Links"
              links={FOOTER_QUICK_LINKS.map(([href, label]) => ({
                href,
                label,
              }))}
            />
            <FooterLinks title="Professional Programs" links={professionalLinks} />
            <FooterLinks title="Research Internships" links={researchLinks} />
            <div className="space-y-10">
              <FooterLinks title="School Programs" links={schoolLinks} />
              <FooterLinks
                title="Legal"
                links={LEGAL_LINKS.map(([href, label]) => ({ href, label }))}
              />
            </div>
          </div>
        </div>

        <p className="mt-20 select-none font-display text-[18vw] font-bold leading-[0.8] tracking-tighter text-white/[0.07] lg:text-[13rem]">
          AEROIN
        </p>

        <div className="mt-6 flex flex-col justify-between gap-3 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row">
          <p>
            © 2026 Aeroin EduTech. All rights reserved. | Empowering education
            through technology.
          </p>
          <Link href="/admin/login" className="hover:text-white">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
