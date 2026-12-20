import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const actions = [
  { label: 'Explore Programs', href: '/programs' },
  { label: 'Book a Free Session', href: '/contact?type=Free%20Demo%20Session' },
];

export default function AboutHero() {
  return (
    <section aria-labelledby="about-heading" className="ab-hero">
      <div className="ab-container ab-hero-grid">
        <div>
          <p className="ab-eyebrow">About Aeroin EduTech</p>
          <h1 id="about-heading">We teach space technology <span>by building it.</span></h1>
          <p className="ab-hero-description">The education and talent-development arm of <strong>The Aeroin Group.</strong> Connecting real engineering experience with practical aerospace education, from the classroom to the workshop.</p>
          <div className="ab-actions">{actions.map((action, index) => <Link key={action.href} href={action.href} className={index === 0 ? 'ab-button ab-button-primary' : 'ab-button ab-button-secondary'}>{action.label}<ArrowUpRight size={18} aria-hidden="true" /></Link>)}</div>
          <p className="ab-location">Perumbakkam, Chennai <span aria-hidden="true">·</span> Live online & on campus</p>
        </div>
        <figure className="ab-hero-photo">
          <div className="ab-hero-image"><Image src="/assets/hero.webp" alt="Aeroin learners displaying aircraft models during a practical aerospace session" fill priority sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover" /></div>
          <figcaption><span>Engineering in practice</span><span>Learn. Build. Explore.</span></figcaption>
        </figure>
      </div>
    </section>
  );
}
