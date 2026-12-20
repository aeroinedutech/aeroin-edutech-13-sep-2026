// Update the vision and mission with approved organization statements.
const panels: { title: string; statements: string[] }[] = [
  { title: 'Our vision', statements: ['To become a globally recognized aerospace and space technology organization driving innovation, research, and talent creation.'] },
  { title: 'Our mission', statements: ['Develop indigenous aerospace and space technologies.', 'Enable industry-academia collaboration.', 'Inspire and train future aerospace professionals.', 'Contribute to India’s growing space ecosystem.'] },
];

export default function MissionVision() {
  return <section aria-label="Our vision and mission" className="ab-section ab-mission"><div className="ab-container ab-mission-grid">{panels.filter((panel) => panel.statements.length).map((panel, index) => <article key={panel.title}><p className="ab-eyebrow">{panel.title}</p>{index === 0 ? <><h2>A future built on innovation and talent.</h2><p className="ab-vision-text">{panel.statements[0]}</p></> : <><h2>Our mission in practice.</h2><ul>{panel.statements.map((statement) => <li key={statement}>{statement}</li>)}</ul></>}</article>)}</div></section>;
}
