'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Linkedin, Plus } from 'lucide-react';

type Leader = { name: string; role: string; photo?: string; bio: string[]; linkedinUrl: string };

const content = {
  heading: 'Meet the People Behind Aeroin',
  subtitle: 'A team driven by aerospace innovation, engineering excellence and a passion for developing future talent.',
  linkedin: 'LinkedIn',
};

// Existing biographies, image paths, and official LinkedIn profiles.
const leaders: Leader[] = [
  {
    name: 'MS Ragul', role: 'Founder and CEO, The Aeroin Group', photo: '/images/Team%20photo/ChatGPT%20Image%20Feb%2012%2C%202026%20at%2004_51_22%20PM.avif',
    linkedinUrl: 'https://www.linkedin.com/in/ragulms/',
    bio: [
      'An aerospace engineer and SpaceTech entrepreneur, MS Ragul is Founder and CEO of The Aeroin Group. He began his entrepreneurial journey in 2022 with a vision to contribute to India’s growing private space sector through technology development and aerospace education.',
      'His vision brings innovative space technologies and talent development together: building the next generation of skilled aerospace professionals and a stronger SpaceTech ecosystem in India and beyond.',
    ],
  },
  {
    name: 'Thirunavukkarasu', role: 'Director and CEO, Aeroin EduTech', photo: '/images/Team%20photo/Thirunavukarasu_JPG.avif',
    linkedinUrl: 'https://www.linkedin.com/in/thirunavukkarasu-r-9b2719227/',
    bio: [
      'An education and operations leader focused on practical, technology-driven learning, Thirunavukkarasu brings experience in operations, management, procurement, program execution, and business development.',
      'Through Aeroin EduTech, he aims to make emerging technology education accessible, help students explore real-world careers, and support informed decisions about their future.',
    ],
  },
  {
    name: 'Deepak Paramanantham', role: 'Human Resource Manager', photo: '/images/Team%20photo/DEEPAK_P_PHOTO.avif',
    linkedinUrl: 'https://www.linkedin.com/in/deepakparamanantham',
    bio: ['Deepak serves in HR at Aeroin EduTech.'],
  },
];

export default function FoundersSection() {
  const [failedPhotos, setFailedPhotos] = useState<string[]>([]);
  const [openProfile, setOpenProfile] = useState<string | null>(null);

  return <section aria-labelledby="leaders-heading" className="ab-section ab-leaders"><div className="ab-container">
    <div className="ab-team-intro">
      <p className="ab-eyebrow ab-team-eyebrow">Leadership</p>
      <h2 id="leaders-heading" className="ab-team-heading">{content.heading}</h2>
      <p className="ab-team-subtitle">{content.subtitle}</p>
    </div>

    <div className="ab-team-grid">{leaders.map((leader) => {
      const photoFailed = failedPhotos.includes(leader.photo!);
      const bioId = `leader-bio-${leader.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
      const isOpen = openProfile === leader.name;
      return <article key={leader.name} className="ab-team-card">
        <div className="ab-team-photo">
          {leader.photo && !photoFailed ? <Image src={leader.photo} alt={`${leader.name}, ${leader.role}`} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover" onError={() => setFailedPhotos((previous) => [...previous, leader.photo!])} /> : <span className="ab-team-initials" aria-hidden="true">{leader.name.split(' ').map((part) => part[0]).join('')}</span>}
        </div>
        <div className="ab-team-body">
          <h3>{leader.name}</h3>
          <p className="ab-team-role">{leader.role}</p>
          <div className="ab-team-footer">
            <a className="ab-team-linkedin" href={leader.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label={`${leader.name} on LinkedIn`}>
              <Linkedin size={15} aria-hidden="true" />
              {content.linkedin}
            </a>
            <button type="button" className="ab-team-toggle" aria-expanded={isOpen} aria-controls={bioId} aria-label={`${isOpen ? 'Hide' : 'Show'} profile details for ${leader.name}`} onClick={() => setOpenProfile(isOpen ? null : leader.name)}>
              <Plus size={17} aria-hidden="true" className={isOpen ? 'is-open' : undefined} />
            </button>
          </div>
          <div id={bioId} className={isOpen ? 'ab-team-bio is-open' : 'ab-team-bio'} aria-hidden={!isOpen}>
            <div className="ab-team-bio-inner">{leader.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          </div>
        </div>
      </article>;
    })}</div>
  </div></section>;
}
