import Image from 'next/image';

type EventPhoto = { src: string; alt: string };
type EventRecord = { title: string; place: string; format: string; date?: string; photos?: EventPhoto[] };
type GalleryPhoto = { file: string; caption: string; layout?: 'large' | 'wide' };

// Use existing gallery photographs and captions.
const gallery: GalleryPhoto[] = [
  { file: 'g1', caption: 'Aeroin Team', layout: 'large' },
  { file: 'g7', caption: 'Aeromodelling Bootcamp for School Students' },
  { file: 'g9', caption: 'Bootcamp for School Students' },
  { file: 'g10', caption: 'CSR Activity for Schools', layout: 'wide' },
  { file: 'g11', caption: 'Expo & Stall — Ulagam Ungal Kayyil' },
  { file: 'g12', caption: 'Guest Lecture for School Students' },
  { file: 'g13', caption: 'Guest Lecture' },
  { file: 'g14', caption: 'Guest Speaker — HR NEXUS 2026' },
  { file: 'g15', caption: 'Guest Speaker at FounderX', layout: 'large' },
  { file: 'g16', caption: 'Guest Speaker for College Event' },
  { file: 'g4', caption: 'Hands-on Training for School Students' },
  { file: 'g5', caption: 'Ideation Workshop', layout: 'wide' },
  { file: 'g17', caption: 'MoU Signed with MH Cockpit' },
  { file: 'g18', caption: 'MoU Signed with SNS Institutions' },
  { file: 'g8', caption: 'Offline Internship Completion' },
  { file: 'g2', caption: 'Rocketry Workshop' },
  { file: 'g19', caption: 'SPACE 5.0 — National Seminar in Association with Dr. M.G.R. University', layout: 'large' },
  { file: 'g3', caption: 'Space Club Inauguration — Chandigarh University' },
  { file: 'g6', caption: 'Technical Workshop — Vels University' },
  { file: 'g20', caption: 'Technical Workshop for College Students', layout: 'wide' },
];
// Maintain the record heading and distinct conference heading.
const content: { heading: string; conferences: string }[] = [{ heading: 'A record, not a highlight reel', conferences: 'Our founder on stage' }];
// Lab photographs are extracted from the company profile, page 16.
const labs: EventRecord[] = [{ title: 'Space Innovation Lab', place: 'IVL Matric School, Dharmapuri', format: 'An established space innovation lab for school-level learning.', photos: [{ src: '/about/ivl-lab.jpg', alt: 'Space Innovation Lab learning equipment at IVL Matric School, Dharmapuri' }] }];
// Workshop photographs are matched to the company profile captions on pages 12–14.
const events: EventRecord[] = [
  { title: 'Hands-on rocketry', place: 'Pondicherry Technological University', format: '3-day workshop for around 180 students', photos: [{ src: '/about/ptu-rocketry.jpg', alt: 'Participants in the rocketry workshop at Pondicherry Technological University' }] },
  { title: 'Drones and UAVs', place: 'Chandigarh University', format: '2-day hands-on workshop', photos: [{ src: '/about/chandigarh-drones.jpg', alt: 'Hands-on drone training at Chandigarh University' }] },
  { title: 'Drone technology', place: 'Venkateshwara Engineering College, Chennai', format: '3-day workshop', photos: [{ src: '/about/venkateshwara-drones.jpg', alt: 'Drone technology instruction at Venkateshwara Engineering College' }] },
  { title: 'Opportunities & Challenges in Aerospace', place: 'Cochin University, Kerala', format: '1-day seminar', photos: [{ src: '/about/cochin-seminar.jpg', alt: 'Aerospace seminar participants at Cochin University' }] },
  { title: 'Design & Development of Cubesat', place: 'Cochin University, Kerala', format: '1-day workshop', photos: [{ src: '/about/cochin-cubesat.jpg', alt: 'CubeSat workshop at Cochin University' }] },
  { title: 'Hands-on knowledge in building Drone & Cubesat', place: 'Karur Saraswathi Vidyalaya School', format: '1-day workshop', photos: [{ src: '/about/karur-workshop.jpg', alt: 'Drone and CubeSat instruction at Karur Saraswathi Vidyalaya School' }] },
  { title: 'Design & Simulation of Fixed-wing drone by CATIA', place: 'Vellore Institute of Technology', format: '1-day workshop', photos: [{ src: '/about/vit-catia.jpg', alt: 'CATIA design workshop at Vellore Institute of Technology' }] },
  { title: 'National Science Day space awareness', place: 'Govt. Higher Secondary School, Krishnagiri', format: 'Space awareness program as part of ISRO’s Space Tutor program', photos: [{ src: '/about/krishnagiri-awareness.jpg', alt: 'Students participating in space awareness activities in Krishnagiri' }] },
];

const categories = [
  { title: 'School Programs', description: 'Making space technology tangible, from first models to a dedicated learning lab.', records: [labs[0], events[5], events[7]] },
  { title: 'College and University Programs', description: 'Engineering conversations and hands-on learning across campuses.', records: [events[1], events[2], events[3]] },
  { title: 'Research and Technical Workshops', description: 'Practical work in rocketry, CubeSat development, and engineering simulation.', records: [events[0], events[4], events[6]] },
  { title: 'Industry and Institutional Collaborations', description: 'Working with organizations to connect learning and engineering practice. A signed MoU differs from a one-time workshop.', records: [
    { title: 'MoU signed with MH Cockpit', place: 'MH Cockpit', format: 'Industry collaboration', photos: [{ src: '/assets/gallery/g17.webp', alt: 'Aeroin and MH Cockpit representatives signing an MoU' }] },
    { title: 'MoU signed with SNS Institutions', place: 'SNS Institutions', format: 'Institutional collaboration', photos: [{ src: '/assets/gallery/g18.webp', alt: 'MoU signing with SNS Institutions' }] },
    { title: 'Space Club inauguration', place: 'Chandigarh University', format: 'Institutional activity', photos: [{ src: '/assets/gallery/g3.webp', alt: 'Space Club inauguration at Chandigarh University' }] },
  ] },
];

export default function WorkshopsAndEvents() {
  return (
    <section aria-labelledby="events-heading" className="ab-section ab-work">
      <div className="ab-container">
        <div className="ab-head ab-head-split">
          <div>
            <p className="ab-eyebrow">Our work in action</p>
            <h2 id="events-heading">Real People. Real Projects.</h2>
          </div>
          <p className="ab-lede">{content[0].heading}. Explore photographs and formats from our school programs, campus workshops and collaborations.</p>
        </div>

        <nav className="ab-category-nav" aria-label="Activity categories">
          {categories.map((category, index) => <a key={category.title} href={`#ab-category-${index}`}>{category.title}</a>)}
        </nav>

        {categories.map((category, index) => (
          <div key={category.title} id={`ab-category-${index}`} className="ab-category">
            <div className="ab-category-heading">
              <div>
                <span className="ab-category-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <h3>{category.title}</h3>
              </div>
              <p>{category.description}</p>
            </div>
            <div className="ab-event-grid">
              {category.records.filter(Boolean).map((event) => (
                <article key={event.title} className="ab-event">
                  {!!event.photos?.length && (
                    <div className="ab-media">
                      <Image src={event.photos[0].src} alt={event.photos[0].alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover" />
                    </div>
                  )}
                  <p className="ab-event-format">{event.format}</p>
                  <h4>{event.title}</h4>
                  <p>{event.place}</p>
                </article>
              ))}
            </div>
          </div>
        ))}

        <details className="ab-archive">
          <summary>
            <span>Explore more photographs from Aeroin</span>
            <span className="ab-archive-count">{gallery.length} photographs</span>
            <span className="ab-archive-icon" aria-hidden="true">+</span>
          </summary>
          <div className="ab-archive-grid">
            {gallery.map((photo) => (
              <figure key={photo.file}>
                <div className="ab-media">
                  <Image src={`/assets/gallery/${photo.file}.webp`} alt={photo.caption} fill sizes="(min-width: 1024px) 23vw, (min-width: 640px) 45vw, 50vw" className="object-cover" />
                </div>
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}
