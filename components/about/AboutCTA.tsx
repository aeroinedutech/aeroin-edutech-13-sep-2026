import Link from 'next/link';

const whatsappNumber = '919176209914';
// Maintain the closing invitation and visit instructions.
const content: { heading: string; whatsapp: string; address: string; email: string; website: string; visit: string }[] = [{
  heading: '', whatsapp: 'Talk to us on WhatsApp',
  address: 'No 21, Pearl Chambers, Rukhumani Nagar, Perumbakkam, Chennai 600100.',
  email: 'info@aeroinedutech.in', website: 'www.aeroinedutech.in',
  visit: 'Visits by appointment. Please ask us first so someone is there.',
}];
// Keep the public phone labels and international dial strings in sync.
const phones: { label: string; href: string }[] = [
  { label: '+91 91762 09914', href: 'tel:+919176209914' },
  { label: '+91 82208 23093', href: 'tel:+918220823093' },
];
// Maintain the next-step links for learners and institutional visitors.
const actions: { label: string; href: string }[] = [
  { label: 'Explore Programs', href: '/programs' },
  { label: 'Research internship', href: '/research-internship' },
  { label: 'Partner with us', href: '/contact?type=Institutional%20Partnership' },
  { label: 'Careers', href: '/careers' },
];

export default function AboutCTA() {
  if (!content.length) return null;
  const item = content[0];
  const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white';
  return <section aria-labelledby="about-contact-heading" className="scroll-mt-28 bg-[#0A1640] px-5 py-20 text-white sm:px-8 md:py-28"><div className="mx-auto max-w-7xl">
    <div className="grid gap-10 lg:grid-cols-2"><div><h2 id="about-contact-heading" className="max-w-xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">{item.heading}</h2>{whatsappNumber && <a href={`https://wa.me/${whatsappNumber}`} className={`mt-8 inline-flex min-h-[48px] items-center rounded-full bg-white px-6 py-3 text-base font-semibold text-[#0047FF] hover:bg-blue-100 ${focus}`}>{item.whatsapp}</a>}</div>
    {actions.length > 0 && <nav aria-label="About page next steps" className="grid content-start gap-4 sm:grid-cols-2">{actions.map((action) => <Link key={action.href} href={action.href} className={`border-b border-white/30 py-4 text-base font-semibold hover:underline ${focus}`}>{action.label}</Link>)}</nav>}</div>
    <address className="mt-14 grid gap-8 border-t border-white/25 pt-8 text-base not-italic leading-7 text-slate-200 md:grid-cols-3">
      {item.address && <p>{item.address}</p>}
      {phones.length > 0 && <div className="flex flex-col items-start gap-3">{phones.map((phone) => <a key={phone.href} href={phone.href} className={`underline underline-offset-4 ${focus}`}>{phone.label}</a>)}</div>}
      <div className="min-w-0 space-y-3">{item.email && <a href={`mailto:${item.email}`} className={`block break-words underline underline-offset-4 ${focus}`}>{item.email}</a>}{item.website && <a href={`https://${item.website}`} className={`block break-words underline underline-offset-4 ${focus}`}>{item.website}</a>}</div>
    </address><p className="mt-8 text-sm leading-6 text-slate-200">{item.visit}</p>
  </div></section>;
}
