// Keep the heading direct about both commitments and limitations.
const content: { heading: string }[] = [{ heading: 'What We Promise, and What We Don’t' }];
// List only commitments Aeroin provides through its programs.
const promises: { title: string; text: string }[] = [
  { title: 'Live learning with a mentor', text: 'Programs run live online or on campus, with a mentor guiding the learning.' },
  { title: 'A defined project', text: 'Build a project and submit it for your mentor to review.' },
  { title: 'A certificate after review', text: 'A certificate is issued after the mentor reviews your submitted project.' },
];
// State limitations openly; never replace them with outcome guarantees.
const boundaries: { title: string; text: string }[] = [
  { title: 'We do not promise a job.', text: 'We do not run a placement desk. We build project experience you can show and explain.' },
  { title: 'We do not promise a published paper.', text: 'We guide writing and submission. Peer review decides whether a paper is accepted.' },
];

export default function Promises() {
  return (
    <section aria-labelledby="promises-heading" className="ab-section ab-commitments">
      <div className="ab-container">
        <div className="ab-head ab-head-split">
          <div>
            <p className="ab-eyebrow">Our commitments</p>
            <h2 id="promises-heading">{content[0].heading}</h2>
          </div>
          <p className="ab-lede">Clear expectations are part of good education. We commit to the learning process and are open about the outcomes we cannot guarantee.</p>
        </div>
        <div className="ab-promises">
          <p className="ab-commit-label">What we promise</p>
          <div className="ab-promise-grid">
            {promises.map((promise) => (
              <article key={promise.title}>
                <h3>{promise.title}</h3>
                <p>{promise.text}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="ab-boundaries">
          <p className="ab-commit-label">What we don’t promise</p>
          {boundaries.map((boundary) => (
            <article key={boundary.title}>
              <h3>{boundary.title}</h3>
              <p>{boundary.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
