import Image from 'next/image';

const credentials = [
  { label: 'ISRO', value: 'Registered Space Tutor' },
  { label: 'MSME', value: 'Registered' },
  { label: 'AWS Space Accelerator: India 2024', value: 'Top 24 startups — The Aeroin Group' },
];

export default function OriginStory() {
  return (
    <section aria-labelledby="origin-heading" className="ab-section ab-story">
      <div className="ab-container">
        <div className="ab-story-head">
          <div>
            <p className="ab-eyebrow">Who we are</p>
            <h2 id="origin-heading">Building a technology <br />Developing the people behind it</h2>
          </div>
          
        </div>

        <div className="ab-story-grid">
          <figure className="ab-story-figure">
            <div className="ab-media">
              <Image src="/assets/gallery/g9.webp" alt="School students attending an Aeroin aerospace bootcamp" fill sizes="(min-width: 901px) 42vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="ab-caption"><span>Bootcamp for school students</span><span>Learning in practice</span></figcaption>
          </figure>

          <div className="ab-story-copy">
            <div className="ab-story-block">
              <p className="ab-story-label">The Aeroin Group</p>
              <p>Founded in 2022, The Aeroin Group develops indigenous aerospace technology across launch systems, near-space technologies and advanced engineering. Its flagship R&amp;D program, SBRL (Stratospheric Balloon Rocket Launcher), explores carrying rockets to the stratosphere by high-altitude balloon before ignition, to reduce atmospheric drag and improve launch efficiency.</p>
            </div>
            <div className="ab-story-block">
              <p className="ab-story-label">Aeroin EduTech</p>
              <p>Aeroin EduTech brings that engineering context into student learning. Aerospace workshops, internships, research programs, student projects and Space Innovation Labs bridge academic knowledge and real-world practice.</p>
              <p>Through industry-oriented training, STEAM education and hands on projects, students learn from a team working on real space technology.</p>
            </div>
          </div>
        </div>

        <div className="ab-credentials" aria-label="Credentials and recognitions">
          <p className="ab-credentials-label">Credentials &amp; recognitions</p>
          {credentials.map((item) => (
            <div key={item.label} className="ab-credential">
              <strong>{item.label}</strong>
              <span>{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
