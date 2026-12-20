const mission = [
  'Deliver practical, industry-oriented aerospace education.',
  'Bridge academic learning with real-world engineering.',
  'Encourage innovation through hands-on projects and research exposure.',
  'Build meaningful collaborations with schools, colleges and industry.',
];

export default function MissionVision() {
  return (
    <section aria-labelledby="mission-heading" className="ab-section ab-mission">
      <div className="ab-container">
        <div className="ab-head">
          <p className="ab-eyebrow">What guides us</p>
          <h2 id="mission-heading">Our Vision &amp; Mission</h2>
        </div>
        <div className="ab-mission-grid">
          <article className="ab-vision">
            <p className="ab-mission-label">Our vision</p>
            <p className="ab-vision-text">To make aerospace and emerging technology education accessible, practical and impactful, inspiring the next generation of innovators and engineers.</p>
          </article>
          <article className="ab-mission-list">
            <p className="ab-mission-label">Our mission</p>
            <ul>
              {mission.map((statement, index) => (
                <li key={statement}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <p>{statement}</p>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
