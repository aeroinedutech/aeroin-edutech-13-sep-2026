import Image from 'next/image';

// Preserve the qualification beneath the internally reported figure.
const content: { heading: string; note: string }[] = [{ heading: 'Learning That Creates Impact.', note: 'Our own count, not an audited statistic.' }];

const contributions = [
  {
    title: 'Space Innovation Lab',
    text: 'Established at IVL Matric School, Dharmapuri, giving school students a dedicated place to explore aerospace.',
    image: '/about/ivl-lab-interior.jpg',
    alt: 'Interior of the Space Innovation Lab at IVL Matric School, Dharmapuri',
  },
  {
    title: 'School-level aerospace and STEM education',
    text: 'Space awareness sessions, aeromodelling, model rocketry and hands-on STEM activities for school students.',
    image: '/about/krishnagiri-awareness.jpg',
    alt: 'School students participating in an ISRO Space Tutor awareness program in Krishnagiri',
  },
  {
    title: 'College-level technical workshops and training',
    text: 'Hands-on campus workshops in drones, CubeSat technology, rocketry and engineering design.',
    image: '/about/chandigarh-drones.jpg',
    alt: 'College students in a hands-on drone training workshop at Chandigarh University',
  },
  {
    title: 'Institutional educational collaborations',
    text: 'MoUs, seminars and joint initiatives that connect academic learning with real engineering practice.',
    image: '/assets/gallery/g19.webp',
    alt: 'Aeroin team with academic partners at the SPACE 5.0 national seminar in association with Dr. M.G.R. University',
  },
];

export default function NumbersRow() {
  return (
    <section aria-labelledby="numbers-heading" className="ab-section ab-impact">
      <div className="ab-container">
        <div className="ab-impact-feature">
          <figure className="ab-impact-figure">
            <div className="ab-media">
              <Image src="/assets/gallery/g10.webp" alt="School students taking part in an Aeroin CSR activity" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <figcaption>CSR activity for schools</figcaption>
          </figure>
          <div className="ab-impact-copy">
            <p className="ab-eyebrow">Our educational impact</p>
            <h2 id="numbers-heading">{content[0].heading}</h2>
            <p className="ab-impact-stat">6,000+</p>
            <p className="ab-impact-caption">students trained and interacted with across the country.</p>
            <p className="ab-note">{content[0].note}</p>
          </div>
        </div>

        <div className="ab-contrib-grid">
          {contributions.map((item) => (
            <article key={item.title} className="ab-contribution">
              <div className="ab-media">
                <Image src={item.image} alt={item.alt} fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 34vw, 100vw" className="object-cover" />
              </div>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
