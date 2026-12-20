const steps = [
  { title: 'Understand', text: 'Introduce scientific and engineering concepts.' },
  { title: 'Explore', text: 'Discover technologies, tools and practical applications.' },
  { title: 'Build', text: 'Apply concepts through hands-on activities and projects.' },
  { title: 'Review', text: 'Receive mentor feedback and understand the outcomes of the work.' },
];

export default function HowWeTeach() {
  return (
    <section aria-labelledby="how-heading" className="ab-section ab-how">
      <div className="ab-container">
        <div className="ab-head">
          <p className="ab-eyebrow">How we teach</p>
          <h2 id="how-heading">From Learning to Building.</h2>
          <p className="ab-lede">Every program follows a simple arc: understand the idea, explore the tools, build something real, then review the work.</p>
        </div>

        <ol className="ab-steps">
          {steps.map((step, index) => (
            <li key={step.title} className="ab-step">
              <span className="ab-step-num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
