import Link from 'next/link';
import {
  ArrowUpRight,
  BookOpen,
  Clock,
  Compass,
  Cpu,
  DraftingCompass,
  FlaskConical,
  GraduationCap,
  School,
} from 'lucide-react';
import {
  AUDIENCE,
  LEARNING_PATHS,
  STATS,
  STEPS,
  TESTIMONIALS,
  WHY,
} from '@/lib/revamp-data';

import { ProgramCard, toCard } from './program-card';

function Stats() {
  const statsData = STATS;

  return (
    <section className="container-shell py-24">
      <div className="grid grid-cols-1 container-shell gap-12 py-24 lg:grid-cols-2">
        {statsData.map((stat, index) => (
          <div key={stat.label} className="text-center">
            <p
              className="font-display text-[clamp(3rem,6vw,4rem)] font-semibold text-[#0047FF] [&_span]:text-[clamp(1rem,2vw,1.2rem)]"
            >
              {stat.value}{stat.suffix}
            </p>
            <p className="mt-2 text-[#0A1640]/75 text-sm">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Why({
  index,
  eyebrow,
  title,
  text,
  items,
}: {
  index: string;
  eyebrow: string;
  title: string;
  text: string;
  items: Array<{ title: string; text: string }>;
}) {
  return (
    <section className="offer-section" aria-labelledby="offer-heading">
      <div className="offer-container">
        <header className="offer-head">
          <p className="offer-eyebrow">{eyebrow}</p>
          <h2 id="offer-heading" className="offer-heading">
            {title}
            <span className="offer-heading-accent">Innovation</span> &amp;
            Institutional Programs
          </h2>
          <p className="offer-intro">{text}</p>
        </header>

        <ul className="offer-grid">
          {items.map((item, i) => (
            <li key={i} className="offer-card-slot">
              <div className="offer-card">
                <span className="offer-card-top">
                  <span className="offer-icon" aria-hidden="true">
                    <School size={22} strokeWidth={1.75} />
                  </span>
                  <span className="offer-badge">Students & Professionals</span>
                </span>

                <h3 className="offer-card-title">{item.title}</h3>
                <p className="offer-card-text">{item.text}</p>

                <span className="offer-card-link">
                  Learn More
                  <ArrowUpRight
                    className="offer-arrow"
                    size={16}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export { Stats, Why }


