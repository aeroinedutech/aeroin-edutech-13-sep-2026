// Preserve the qualification beneath the internally reported figures.
const content: { heading: string; note: string }[] = [{ heading: 'Where we are today', note: 'Our own count, not an audited statistic.' }];
// Use only the supplied reach, accelerator selection, and established lab facts.
const numbers: { value: string; label: string }[] = [
  { value: '6,000+', label: 'Students trained and interacted with across the country.' },
  { value: 'Top 24', label: 'Space startups in the AWS Space Accelerator: India program, 2024.' },
  { value: 'Space Innovation Lab', label: 'Established at IVL Matric School, Dharmapuri.' },
];export default function NumbersRow() {
  return <section aria-labelledby="numbers-heading" className="ab-section ab-impact"><div className="ab-container"><p className="ab-eyebrow">Our impact</p><h2 id="numbers-heading">Progress built through practice.</h2><dl className="ab-numbers">{numbers.map((item) => <div key={item.value}><dt>{item.value}</dt><dd>{item.label}</dd></div>)}</dl><p className="ab-note">{content[0].note}</p></div></section>;
}
