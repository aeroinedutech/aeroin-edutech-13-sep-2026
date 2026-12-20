const story = [
  { label: 'Technology development', title: 'The Aeroin Group', text: 'Founded in 2022, The Aeroin Group develops indigenous aerospace technology across launch systems, near-space technologies, and advanced engineering.', detail: 'Its flagship R&D program, SBRL (Stratospheric Balloon Rocket Launcher), explores carrying rockets to the stratosphere by high-altitude balloon before ignition, to reduce atmospheric drag and improve launch efficiency.' },
  { label: 'Education & talent development', title: 'Aeroin EduTech', text: 'We bring that engineering context into student learning. Aerospace workshops, internships, research programs, and student projects bridge academic knowledge and real-world practice.', detail: 'Through industry-oriented training, STEAM education, and Space Labs for schools and colleges, students learn from a team working on real space technology.' },
];

export default function OriginStory() {
  return <section aria-labelledby="origin-heading" className="ab-section ab-story"><div className="ab-container">
    <div className="ab-section-intro"><div><p className="ab-eyebrow">Our story</p><h2 id="origin-heading">Building technology.<br />Developing the people behind it.</h2></div><p>Aeroin began in <strong>2022</strong> with a vision to contribute to India’s space ecosystem through innovation and education. Those two ambitions continue to shape our work.</p></div>
    <div className="ab-story-grid">{story.map((item) => <article key={item.title}><p className="ab-eyebrow">{item.label}</p><h3>{item.title}</h3><p>{item.text}</p><p>{item.detail}</p></article>)}</div>
    <p className="ab-story-tagline">Build People. Build Space. Build the Future.</p>
  </div></section>;
}
