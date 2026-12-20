import Image from 'next/image';

type Milestone = { year: number | null; title: string; description: string; photo?: { src: string; alt: string } };
// Keep timeline labels and future education ambitions explicitly distinguished.
const content: { heading: string; future: string; goal: string; visionLabel: string; vision: string }[] = [{
  heading: 'Our journey', future: 'Where we are headed', goal: 'Goal', visionLabel: 'Vision',
  vision: 'A complete SpaceTech education ecosystem: from school-level space education to college programs, advanced aerospace training, and B.Tech Space Technology programs in collaboration with institutions.',
}];
// Add completed milestones only; leave unknown years null rather than guessing.
const achievements: Milestone[] = [
  { year: 2022, title: 'The beginning', description: 'Aeroin started with a vision to contribute to India’s space ecosystem through innovation and education.' },
  { year: 2022, title: 'MSME registration', description: 'Registered as an MSME.' },
  { year: 2023, title: 'Company incorporation', description: 'Incorporated as a registered company.' },
  { year: 2024, title: 'AWS Space Accelerator: India', description: 'Selected among the Top 24 space startups for the program.' },
  { year: 2024, title: 'Overall Startup Award', description: 'Won at the Pondicherry Startup Conference.' },
  { year: 2025, title: 'SBRL research and development', description: 'Completed R&D for SBRL.' },
  { year: null, title: 'PATHFINDER selection', description: 'Selected for the PATHFINDER program by iTNT, Government of Tamil Nadu.' },
];
// Future milestones are goals, never completed achievements or guaranteed outcomes.
const goals: { year: number; description: string }[] = [
  { year: 2027, description: 'Extensive testing of systems and mechanisms.' },
  { year: 2028, description: 'Plan for a first suborbital-level launch mission.' },
  { year: 2030, description: 'Long-term goal of orbital-class launch capability.' },
];

export default function Journey() {
  if (!content.length || (!achievements.length && !goals.length)) return null;
  return <section aria-labelledby="journey-heading" className="scroll-mt-28 bg-white px-5 py-20 text-[#14181F] sm:px-8 md:py-28">
    <div className="mx-auto max-w-7xl"><h2 id="journey-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl">{content[0].heading}</h2>
      <div className="mt-12 grid items-start gap-14 lg:grid-cols-2">
        {achievements.length > 0 && <ol className="ml-2 border-l border-[#0A1640]/25">{achievements.map((item) => <li key={item.title} className="relative pb-10 pl-7 last:pb-0"><span aria-hidden="true" className="absolute -left-1.5 top-2 h-3 w-3 rounded-full bg-[#0047FF]" />{item.year && <p className="mb-2 text-sm font-semibold text-[#0047FF]">{item.year}</p>}<h3 className="text-xl font-semibold">{item.title}</h3><p className="mt-2 text-base leading-7 text-[#4A5070]">{item.description}</p>{item.photo && <Image src={item.photo.src} alt={item.photo.alt} width={640} height={400} className="mt-5 h-auto w-full rounded-xl" />}</li>)}</ol>}
        {(goals.length > 0 || content[0].vision) && <aside className="rounded-2xl bg-[#F5F6F2] p-6 sm:p-9"><h3 className="text-2xl font-semibold">{content[0].future}</h3>{goals.length > 0 && <ul className="mt-7 space-y-7">{goals.map((goal) => <li key={goal.year}><p className="text-sm font-semibold text-[#0047FF]">{content[0].goal} · {goal.year}</p><p className="mt-2 text-base leading-7 text-[#4A5070]">{goal.description}</p></li>)}</ul>}{content[0].vision && <div className="mt-8 border-t border-[#0A1640]/20 pt-7"><p className="text-sm font-semibold text-[#0047FF]">{content[0].visionLabel}</p><p className="mt-3 text-base leading-7 text-[#4A5070]">{content[0].vision}</p></div>}</aside>}
      </div>
    </div>
  </section>;
}
