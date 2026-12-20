'use client';

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Clock3,
  FlaskConical,
  Layers,
  Lightbulb,
  MonitorSmartphone,
  Orbit,
  Presentation,
  Rocket,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import './what-we-offer.css';

type Audience = 'students' | 'schools' | 'institutions';
type FilterValue = 'all' | Audience | 'research-internship';

type OfferCard = {
  id: string;
  title: string;
  description: string;
  audience: Audience;
  badge: string;
  duration: string;
  mode: string;
  href: string;
  icon: LucideIcon;
};

/**
 * ── EDIT CARD CONTENT HERE ──────────────────────────────────────────────
 * Add / remove cards or change copy, links, icons and meta in this array.
 * audience: 'students' → Students & Professionals | 'institutions' → Institutions
 */
const OFFER_CARDS: OfferCard[] = [
  {
    id: 'skilling-programs',
    title: 'Skilling Programs',
    description:
      'Build practical, job-ready skills in aerospace, space technology and emerging engineering fields.',
    audience: 'students',
    badge: 'Students & Professionals',
    duration: 'Flexible',
    mode: 'Online / On-campus',
    href: '/programs',
    icon: Wrench,
  },
  {
    id: 'boot-camps',
    title: 'Boot Camps',
    description:
      'Intensive, project-led camps where learners design, build and test real aerospace systems.',
    audience: 'students',
    badge: 'Students & Professionals',
    duration: '3–5 days',
    mode: 'Online / On-campus',
    href: '/boot-camps',
    icon: Rocket,
  },
  {
    id: 'ideation-workshops',
    title: 'Ideation Workshops',
    description:
      'Turn early ideas into clear technical concepts, prototypes and actionable project plans.',
    audience: 'students',
    badge: 'Students & Professionals',
    duration: '1–2 days',
    mode: 'On-campus',
    href: '/ideation-workshops',
    icon: Lightbulb,
  },
  {
    id: 'faculty-development',
    title: 'Faculty Development Programs',
    description:
      'Equip educators with aerospace know-how and modern STEM teaching practices they can use in class.',
    audience: 'institutions',
    badge: 'Institutions',
    duration: '2–5 days',
    mode: 'Online / On-campus',
    href: '/faculty-development',
    icon: Presentation,
  },
  {
    id: 'value-added-programs',
    title: 'Value Added Programs',
    description:
      'Add specialised technical modules that strengthen and extend your existing academic curriculum.',
    audience: 'institutions',
    badge: 'Institutions',
    duration: 'Flexible',
    mode: 'Online / On-campus',
    href: '/value-added-programs',
    icon: Layers,
  },
  {
    id: 'space-lab',
    title: 'Space Lab Setup',
    description:
      'Set up a practical lab with the tools, kits and guidance your institution needs to teach space tech.',
    audience: 'institutions',
    badge: 'Institutions',
    duration: 'Project-based',
    mode: 'On-campus',
    href: '/space-lab',
    icon: Orbit,
  },
  {
    id: 'research-internship',
    title: 'Research Internship',
    description:
      '3-month deep research programs with theory, design, simulation, research execution, and research paper publication guidance.',
    audience: 'institutions',
    badge: 'Institutions',
    duration: '3 Months',
    mode: 'Online / On-campus',
    href: '/research-internship',
    icon: FlaskConical,
  },
];

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'students', label: 'Schools & Professionals' },
  { value: 'institutions', label: 'For Institutions' },
  { value: 'research-internship', label: 'Research Internship' },
];

export function WhatWeOffer() {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [isSwitching, setIsSwitching] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const gridRef = useRef<HTMLUListElement>(null);
  const switchTimer = useRef<number | null>(null);

  const visibleCards =
    filter === 'all'
      ? OFFER_CARDS
      : filter === 'research-internship'
      ? OFFER_CARDS.filter((card) => card.id === 'research-internship')
      : OFFER_CARDS.filter((card) => card.audience === filter);

  /* Fade-up reveal as the grid enters the viewport */
  useEffect(() => {
    const node = gridRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  /* Clean up a pending filter transition on unmount */
  useEffect(
    () => () => {
      if (switchTimer.current !== null) {
        window.clearTimeout(switchTimer.current);
      }
    },
    [],
  );

  const handleFilter = (value: FilterValue) => {
    if (value === filter) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setFilter(value);
      return;
    }

    setIsSwitching(true);
    if (switchTimer.current !== null) {
      window.clearTimeout(switchTimer.current);
    }
    switchTimer.current = window.setTimeout(() => {
      setFilter(value);
      setIsSwitching(false);
    }, 180);
  };

  /* Accent glow that follows the pointer over each card */
  const handleCardPointerMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--offer-glow-x', `${event.clientX - rect.left}px`);
    card.style.setProperty('--offer-glow-y', `${event.clientY - rect.top}px`);
  };

  const handleCardPointerLeave = (event: MouseEvent<HTMLAnchorElement>) => {
    event.currentTarget.style.setProperty('--offer-glow-x', '50%');
    event.currentTarget.style.setProperty('--offer-glow-y', '-10%');
  };

  return (
    <section
      id="what-we-offer"
      className="offer-section"
      aria-labelledby="offer-heading"
    >
      <div className="offer-container">
        <div className="offer-orbit" aria-hidden="true">
          <svg viewBox="0 0 520 520" fill="none" focusable="false">
            <defs>
              <radialGradient
                id="offer-orbit-glow"
                cx="0"
                cy="0"
                r="1"
                gradientUnits="userSpaceOnUse"
                gradientTransform="translate(268 252) rotate(90) scale(132)"
              >
                <stop stopColor="#FF5A36" stopOpacity="0.38" />
                <stop offset="1" stopColor="#FF5A36" stopOpacity="0" />
              </radialGradient>
              <linearGradient
                id="offer-orbit-stroke"
                x1="64"
                y1="92"
                x2="462"
                y2="436"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#FF8F78" stopOpacity="0.55" />
                <stop offset="0.55" stopColor="#FFFFFF" stopOpacity="0.16" />
                <stop offset="1" stopColor="#FF5A36" stopOpacity="0" />
              </linearGradient>
            </defs>

            <circle
              cx="268"
              cy="252"
              r="176"
              stroke="url(#offer-orbit-stroke)"
              strokeDasharray="2 9"
            />
            <ellipse
              cx="268"
              cy="252"
              rx="236"
              ry="86"
              transform="rotate(-23 268 252)"
              stroke="url(#offer-orbit-stroke)"
              strokeOpacity="0.7"
            />
            <ellipse
              cx="268"
              cy="252"
              rx="236"
              ry="86"
              transform="rotate(31 268 252)"
              stroke="url(#offer-orbit-stroke)"
              strokeOpacity="0.28"
            />

            <circle cx="268" cy="252" r="72" fill="url(#offer-orbit-glow)" />
            <circle
              cx="268"
              cy="252"
              r="38"
              fill="#081234"
              stroke="#FF8F78"
              strokeOpacity="0.5"
            />
            <ellipse
              cx="268"
              cy="252"
              rx="72"
              ry="19"
              transform="rotate(-23 268 252)"
              stroke="#FF8F78"
              strokeOpacity="0.5"
            />

            <circle cx="430" cy="206" r="4.5" fill="#FF5A36" fillOpacity="0.8" />
            <circle cx="112" cy="338" r="3" fill="#FF8F78" fillOpacity="0.55" />
          </svg>
        </div>

        <header className="offer-head">
          <p className="offer-eyebrow">
            <span className="offer-eyebrow-prefix">/01</span>
            <span className="offer-eyebrow-line" aria-hidden="true" />
            What We Offer
          </p>
          <h2 id="offer-heading" className="offer-heading">
            Explore Aerospace Learning,{' '}
            <span className="offer-heading-accent">Innovation</span> &amp;
            Institutional Programs
          </h2>
          <p className="offer-intro">
            Seven focused ways to learn, teach and build in space technology —
            designed for students, working professionals and institutions across
            India.
          </p>
        </header>

        <div className="offer-toolbar">
          <div
            className="offer-tabs"
            role="group"
            aria-label="Filter offerings by audience"
          >
            {FILTERS.map((item) => (
              <button
                key={item.value}
                type="button"
                className="offer-tab"
                aria-pressed={filter === item.value}
                onClick={() => handleFilter(item.value)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <ul
          ref={gridRef}
          className={`offer-grid${isSwitching ? ' is-switching' : ''}`}
        >
          {visibleCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <li
                key={`${filter}-${card.id}`}
                className={`offer-card-slot${revealed ? ' is-visible' : ''}`}
                style={{ '--card-index': index } as CSSProperties}
              >
                <Link
                  href={card.href}
                  className="offer-card"
                  aria-label={`Explore ${card.title}`}
                  onMouseMove={handleCardPointerMove}
                  onMouseLeave={handleCardPointerLeave}
                >
                  <span className="offer-card-top">
                    <span className="offer-icon" aria-hidden="true">
                      <Icon size={22} strokeWidth={1.75} />
                    </span>
                    <span className="offer-badge">{card.badge}</span>
                  </span>

                  <h3 className="offer-card-title">{card.title}</h3>
                  <p className="offer-card-text">{card.description}</p>

                  <span className="offer-card-meta">
                    <span className="offer-meta-chip">
                      <Clock3 size={14} strokeWidth={2} aria-hidden="true" />
                      <span className="offer-meta-label">Duration</span><span className="offer-meta-value">{card.duration}</span>
                    </span>
                    <span className="offer-meta-chip">
                      <MonitorSmartphone
                        size={14}
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span className="offer-meta-label">Mode</span><span className="offer-meta-value">{card.mode}</span>
                    </span>
                  </span>

                  <span className="offer-card-link">
                    Explore
                    <ArrowRight
                      className="offer-arrow"
                      size={16}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
