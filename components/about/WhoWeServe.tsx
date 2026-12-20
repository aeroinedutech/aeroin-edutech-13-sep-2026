import Image from 'next/image';

const audiences = [
  {
    tag: 'Schools',
    title: 'School Students',
    text: 'Age-appropriate aerospace and STEM programs that make science tangible — from aeromodelling and model rocketry to a dedicated Space Innovation Lab.',
    image: '/about/karur-workshop.jpg',
    alt: 'School students with drone and CubeSat models at an Aeroin workshop',
  },
  {
    tag: 'Higher education',
    title: 'College Students',
    text: 'Technical workshops, internships and research exposure that connect coursework with real aerospace practice.',
    image: '/assets/gallery/g16.webp',
    alt: 'College students attending an Aeroin guest lecture',
  },
  {
    tag: 'Institutions',
    title: 'Educational Institutions',
    text: 'Curriculum-aligned modules, faculty development and space lab setups that bring practical aerospace education onto your campus.',
    image: '/assets/gallery/g19.webp',
    alt: 'Aeroin team with academic partners at the SPACE 5.0 national seminar in association with Dr. M.G.R. University',
  },
];

export default function WhoWeServe() {
  return (
    <section aria-labelledby="serve-heading" className="ab-section ab-serve">
      <div className="ab-container">
        <div className="ab-head ab-head-split">
          <div>
            <p className="ab-eyebrow">Who we serve</p>
            <h2 id="serve-heading">Learning for Every Stage.</h2>
          </div>
          <p className="ab-lede">Tailored pathways for every learner — from a student’s first rocket to an institution’s dedicated space lab.</p>
        </div>

        <div className="ab-serve-grid">
          {audiences.map((audience) => (
            <article key={audience.title} className="ab-serve-card">
              <div className="ab-media">
                <Image src={audience.image} alt={audience.alt} fill sizes="(min-width: 1024px) 31vw, (min-width: 768px) 31vw, 100vw" className="object-cover" />
              </div>
              <p className="ab-serve-tag">{audience.tag}</p>
              <h3>{audience.title}</h3>
              <p className="ab-serve-desc">{audience.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
