import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const domains = [
  {
    title: 'Space Science',
    text: 'Explore astronomy, planetary science and the missions that help us understand the universe.',
    image: '/assets/programs/astronomy-astrophysics-for-schools.webp',
    alt: 'Astronomy and space science program visual',
  },
  {
    title: 'Rocketry',
    text: 'Learn how rockets work — propulsion, aerodynamics and launch — through practical model rocketry.',
    image: '/assets/gallery/g2.webp',
    alt: 'Model rocket launching during an Aeroin rocketry session',
  },
  {
    title: 'Aerospace Engineering',
    text: 'Discover how aircraft and spacecraft are designed, built and tested, from structures to flight.',
    image: '/assets/programs/aerospace-design-simulation.webp',
    alt: 'Rocket design and simulation visual for aerospace engineering',
  },
  {
    title: 'Aeromodelling',
    text: 'Design, build and fly model aircraft while understanding stability, control and flight principles.',
    image: '/assets/gallery/g7.webp',
    alt: 'Students building models at an aeromodelling bootcamp',
  },
  {
    title: 'Drone and UAV Technology',
    text: 'Build and operate drones; explore flight controllers, navigation, autonomy and real-world applications.',
    image: '/about/chandigarh-drones.jpg',
    alt: 'Hands-on drone training at Chandigarh University',
  },
  {
    title: 'CubeSat and Satellite Technology',
    text: 'Understand satellite subsystems, integration, testing and mission operations through CubeSat projects.',
    image: '/assets/programs/cubesat-technology-for-schools.webp',
    alt: 'CubeSat and satellite technology program visual',
  },
  {
    title: 'Engineering Design and Simulation',
    text: 'Turn ideas into CAD models and simulations to test designs before building prototypes.',
    image: '/about/vit-catia.jpg',
    alt: 'Students working on design and simulation at Vellore Institute of Technology',
  },
  {
    title: 'STEM Education',
    text: 'Hands-on science, technology, engineering and mathematics experiences that make learning tangible.',
    image: '/about/krishnagiri-awareness.jpg',
    alt: 'School students holding a rocket model at a space awareness session',
  },
];

export default function WhatWeTeach() {
  return (
    <section aria-labelledby="teach-heading" className="ab-section ab-teach">
      <div className="ab-container">
        <div className="ab-head">
          <p className="ab-eyebrow">What we teach</p>
          <h2 id="teach-heading">Explore the Technologies Shaping Tomorrow.</h2>
          <p className="ab-lede">Eight interconnected domains that take learners from scientific curiosity to engineering practice.</p>
        </div>

        <div className="ab-teach-grid">
          {domains.map((domain, index) => (
            <article key={domain.title} className="ab-domain">
              <div className="ab-media">
                <Image src={domain.image} alt={domain.alt} fill sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 100vw" className="object-cover" />
              </div>
              <div className="ab-domain-body">
                <span className="ab-domain-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <h3>{domain.title}</h3>
                <p>{domain.text}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="ab-section-foot">Looking for a structured program? <Link href="/programs">Explore all programs <ArrowUpRight size={15} aria-hidden="true" /></Link></p>
      </div>
    </section>
  );
}
