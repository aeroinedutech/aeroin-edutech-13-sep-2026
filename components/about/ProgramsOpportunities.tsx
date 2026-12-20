import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const opportunities = [
  {
    title: 'Technical Workshops',
    text: 'Hands-on sessions in rocketry, drones, CubeSats, design and simulation, delivered on campus or online.',
    image: '/assets/gallery/g6.webp',
    alt: 'Students attending an Aeroin technical workshop',
    href: '/programs',
  },
  {
    title: 'Internship Programs',
    text: 'Project-based internships with mentor guidance, from a defined brief to final review.',
    image: '/assets/gallery/g8.webp',
    alt: 'Internship cohort at Aeroin',
    href: '/programs',
  },
  {
    title: 'Research Programs',
    text: 'Research exposure with manuscript and submission guidance. Acceptance depends on peer review.',
    image: '/assets/programs/research-satellite-imagery-ai.webp',
    alt: 'Satellite imagery and Earth observation research visual',
    href: '/research-internship',
  },
  {
    title: 'Institutional Programs',
    text: 'Curriculum-aligned modules, faculty development and value-added programs for schools and colleges.',
    image: '/about/cochin-seminar.jpg',
    alt: 'Participants at an Aeroin institutional seminar at Cochin University',
    href: '/programs',
  },
  {
    title: 'Space Innovation Labs',
    text: 'Plan and set up an aerospace learning lab with equipment specification and staff training.',
    image: '/about/ivl-lab.jpg',
    alt: 'Space Innovation Lab set up at IVL Matric School, Dharmapuri',
    href: '/programs',
  },
  {
    title: 'Hands-on Training',
    text: 'Immersive build sessions that turn concepts into working models and prototypes.',
    image: '/assets/gallery/g4.webp',
    alt: 'Students building a model during a hands-on Aeroin training session',
    href: '/programs',
  },
];

export default function ProgramsOpportunities() {
  return (
    <section aria-labelledby="programs-heading" className="ab-section ab-programs">
      <div className="ab-container">
        <div className="ab-programs-layout">
          <div className="ab-programs-intro">
            <p className="ab-eyebrow">Programs &amp; opportunities</p>
            <h2 id="programs-heading">Programs &amp; Opportunities</h2>
            <p className="ab-lede">From a single workshop to a full Space Innovation Lab, every offering is built around practical work and mentor guidance.</p>
            <Link href="/programs" className="ab-btn ab-btn-primary ab-programs-cta">
              Explore all programs
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div className="ab-program-list">
            {opportunities.map((item) => (
              <Link key={item.title} href={item.href} className="ab-program-row">
                <div className="ab-program-media">
                  <Image src={item.image} alt={item.alt} fill sizes="(min-width: 1024px) 15vw, 100vw" className="object-cover" />
                </div>
                <div className="ab-program-body">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
                <span className="ab-program-more" aria-hidden="true">Explore <ArrowUpRight size={15} /></span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
