import Image from 'next/image';

const differences = [
  { title: 'Learn Through Building', text: 'Work through practical aerospace projects, from aircraft design to drone and CubeSat activities. Every concept connects to something you can investigate and build.', image: '/about/karur-workshop.jpg', alt: 'Students learning with drones and CubeSat models at Karur Saraswathi Vidyalaya School' },
  { title: 'Learn with Industry Context', text: 'Learn from a team working on indigenous aerospace R&D. See how engineering ideas connect to system design, prototyping and testing.', image: '/assets/gallery/g17.webp', alt: 'Aeroin and MH Cockpit representatives at an MoU signing' },
  { title: 'Build Something Meaningful', text: 'Develop a defined project and submit it for mentor review. Build experience you can explain, supported by feedback on your work.', image: '/about/vit-catia.jpg', alt: 'Learners working on design and simulation at Vellore Institute of Technology' },
];

export default function Difference() {
  return (
    <section aria-labelledby="difference-heading" className="ab-section ab-difference">
      <div className="ab-container">
        <div className="ab-head ab-head-split">
          <div>
            <p className="ab-eyebrow">What makes Aeroin different</p>
            <h2 id="difference-heading">Engineering is something you do.</h2>
          </div>
          <p className="ab-lede">Three principles shape every Aeroin learning experience, and all of them point toward practical capability.</p>
        </div>
        <div className="ab-difference-grid">
          {differences.map((item, index) => (
            <article key={item.title} className="ab-difference-card">
              <div className="ab-media">
                <Image src={item.image} alt={item.alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover" />
              </div>
              <div className="ab-difference-body">
                <span className="ab-card-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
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
