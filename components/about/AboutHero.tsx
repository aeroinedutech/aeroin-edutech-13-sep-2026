import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const actions = [
  { label: 'Explore Programs', href: '/programs', variant: 'ab-btn-primary' },
  { label: 'Book a Session', href: '/contact?type=Free%20Demo%20Session', variant: 'ab-btn-secondary' },
];

export default function AboutHero() {
  return (
    <section aria-labelledby="about-heading" className="ab-hero">
      <div className="ab-container ab-hero-grid">
        <div className="ab-hero-copy">
          <h1 id="about-heading" className="ab-hero-statement">We teach space technology <span>by building it.</span></h1>
          <p className="ab-hero-desc">The education and talent-development arm of <strong>The Aeroin Group.</strong> Connecting real engineering experience with practical aerospace education, from the classroom to the workshop.</p>
          <div className="ab-hero-actions">
            {actions.map((action) => (
              <Link key={action.href} href={action.href} className={`ab-btn ${action.variant}`}>
                {action.label}
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            ))}
          </div>
          <p className="ab-hero-meta">Perumbakkam, Chennai <span aria-hidden="true">·</span> Live online &amp; on campus</p>
        </div>
        <figure className="ab-hero-figure">
          <div className="ab-hero-image">
            <Image src="/assets/hero.webp" alt="Aeroin learners displaying aircraft models during a practical aerospace session" fill priority sizes="(min-width: 901px) 48vw, 100vw" className="object-cover" />
          </div>
          <figcaption><span>Engineering in practice</span><span>Learn. Build. Explore.</span></figcaption>
        </figure>
      </div>
    </section>
  );
}
