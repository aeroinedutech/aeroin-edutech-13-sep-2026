/* LearningPath.jsx
   Put this file in the same directory as LearningPath.module.css.
   Import the CSS: import styles from './LearningPath.module.css';
   Default export: export default function LearningPath() { ... }
   Edit the const stages array at the top to change any text or data.
*/

const stages = [
  {
    level: 'Beginner',
    title: 'Personalised Discovery Session',
    duration: '1-on-1 Live Session',
    points: [
      'Understand your goals and interests',
      'Explore our learning approach and curriculum',
      'Ask questions about programs and pathways',
    ],
    outcome: "You'll leave with a clear learning path tailored to your aspirations.",
    cta: 'Explore Programs',
    featured: true,
  },
  {
    level: 'Intermediate',
    title: 'Master Program',
    duration: '15 Days',
    points: [
      'Build your technical foundation',
      'Understand core concepts in space technology',
      'Complete hands-on exercises and assessments',
    ],
    outcome: "You'll leave with a solid foundation in aerospace fundamentals.",
    cta: 'Enquire Now',
    featured: false,
  },
  {
    level: 'Intermediate',
    title: 'Innovative Program',
    duration: '4 Weeks',
    points: [
      'Apply concepts through design activities',
      'Use engineering simulation tools',
      'Prototype and iterate on your ideas',
    ],
    outcome: "You'll leave with a working prototype and design portfolio.",
    cta: 'Enquire Now',
    featured: false,
  },
  {
    level: 'Advanced',
    title: 'Advanced Program',
    duration: '8 Weeks',
    points: [
      'Work on design and simulation projects',
      'Tackle research-oriented activities',
      'Get expert mentor feedback',
    ],
    outcome: "You'll leave with advanced project experience.",
    cta: 'Enquire Now',
    featured: false,
  },
  {
    level: 'Expert',
    title: 'Deep Research Program',
    duration: '3 Months',
    points: [
      'Run a full research pathway',
      'Prepare a research paper',
      'Get publication guidance',
    ],
    outcome: "You'll leave with a paper ready for submission.",
    cta: 'Enquire Now',
    featured: false,
  },
];

export default function LearningPath() {
  return (
    <section className={styles.section} aria-labelledby="lp-heading">
      <div className={styles.container}>
        <p className={styles.label}>/02 — CHOOSE YOUR LEARNING PATH</p>
        <h2 id="lp-heading" className={styles.heading}>
          Find Your Path to the Stars
        </h2>
        <p className={styles.intro}>
          Five progressive stages from discovery to advanced research, designed for students, professionals and institutions across India.
        </p>
        <ol className={styles.grid}>
          {stages.map((stage, index) => {
            const isFeatured = stage.featured;
            return (
              <li key={stage.level}>
                <article
                  className={`${styles.card} ${isFeatured ? styles.cardFeatured : ''}`}
                >
                  <div className={styles.stepper}>
                    <span className={styles.stepDot}>{index + 1}</span>
                    <span className={styles.stepLine}></span>
                  </div>
                  <div>
                    <span className={styles.badge}>{stage.level}</span>
                    {isFeatured && (
                      <span className={styles.startBadge}>Start here</span>
                    )}
                  </div>
                  <h3 className={styles.cardTitle}>{stage.title}</h3>
                  <p className={styles.meta}>{stage.duration}</p>
                  <ul className={styles.list}>
                    {stage.points.map((point, pIdx) => (
                      <li key={pIdx}>{point}</li>
                    ))}
                  </ul>
                  <p className={styles.outcome}>{stage.outcome}</p>
                  <a
                    href="#contact"
                    className={isFeatured ? styles.ctaFilled : styles.ctaOutline}
                    aria-label={`${stage.cta}: ${stage.title}`}
                  >
                    {stage.cta} →
                  </a>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
