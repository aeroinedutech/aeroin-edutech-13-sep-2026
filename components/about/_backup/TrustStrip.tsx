import Image from 'next/image';

const credentials = [
  { title: 'ISRO', text: 'Registered Space Tutor', image: '/assets/isro.png' },
  { title: 'The Aeroin Group', text: 'Education & talent development', image: null },
  { title: 'MSME', text: 'Registered', image: null },
  { title: 'Top 24', text: 'AWS Space Accelerator: India 2024', image: null },
];

export default function TrustStrip() {
  return <section aria-label="Trust and recognition" className="ab-trust"><ul className="ab-container">{credentials.map((item) => <li key={item.title}>{item.image && <Image src={item.image} alt="" width={44} height={44} />}<div><p>{item.title}</p><span>{item.text}</span></div></li>)}</ul></section>;
}
