// Keep the relationship qualification visible alongside collaboration lists.
const content: { heading: string; awards: string; institutions: string; companies: string; qualification: string }[] = [{
  heading: 'Recognition and partners', awards: 'Recognition', institutions: 'Institutions', companies: 'Companies',
  qualification: 'A signed MoU is different from a workshop delivered once; the institution list includes MoUs or programs and does not imply the same relationship with every institution.',
}];
// Add only documented awards, selections, and registrations.
const awards: string[] = [
  'Top 24, AWS Space Accelerator: India 2024',
  'Overall Startup Award, Pondicherry Startup Conference 2024',
  'PATHFINDER program by iTNT, Government of Tamil Nadu',
  'MSME registered',
  'ISRO Registered Space Tutor',
];
// List institutions with MoUs or programs without implying identical relationships.
const institutions: string[] = [
  'SRM Institute of Science and Technology', 'Chandigarh University',
  'Hindusthan College of Engineering and Technology', 'Lovely Professional University',
  'Dr. M.G.R. Educational and Research Institute', 'SNS Institutions',
  'Periyar Maniammai Institute of Science and Technology', 'Pondicherry Technological University',
  'Vellore Institute of Technology', 'Cochin University',
];
// Add verified collaborating companies as plain text, without logos.
const companies: string[] = ['MH Cockpit', 'Rocketry Tamil', 'LABRAT', 'Mad Scientist', 'Acceleron Aerospace', 'CosmoBuzz', 'Vaanam Space Accelerator'];

export default function Recognitions() {
  if (!content.length || (!awards.length && !institutions.length && !companies.length)) return null;
  const labels = content[0];
  return <section aria-labelledby="recognitions-heading" className="scroll-mt-28 bg-[#F5F6F2] px-5 py-20 text-[#14181F] sm:px-8 md:py-28"><div className="mx-auto max-w-7xl"><h2 id="recognitions-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl">{labels.heading}</h2><div className="mt-12 grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
    {awards.length > 0 && <div><h3 className="text-xl font-semibold">{labels.awards}</h3><ul className="mt-5 divide-y divide-[#0A1640]/20">{awards.map((award) => <li key={award} className="py-5 text-base font-medium leading-7 text-[#0047FF]">{award}</li>)}</ul></div>}
    {(institutions.length > 0 || companies.length > 0) && <div className="space-y-8">{institutions.length > 0 && <div><h3 className="text-xl font-semibold">{labels.institutions}</h3><ul className="mt-5 grid gap-3 sm:grid-cols-2">{institutions.map((institution) => <li key={institution} className="text-base leading-7 text-[#4A5070]">{institution}</li>)}</ul><p className="mt-6 border-l-2 border-[#0047FF] pl-4 text-sm leading-6 text-[#4A5070]">{labels.qualification}</p></div>}{companies.length > 0 && <div><h3 className="text-xl font-semibold">{labels.companies}</h3><ul className="mt-5 grid gap-3 sm:grid-cols-2">{companies.map((company) => <li key={company} className="text-base leading-7 text-[#4A5070]">{company}</li>)}</ul></div>}</div>}
  </div></div></section>;
}
