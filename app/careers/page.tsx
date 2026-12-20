import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, CircuitBoard, FlaskConical, Users, TrendingUp, Plus, Mail } from 'lucide-react';
import { CAREERS_CONTENT, SITE } from '@/lib/revamp-data';
import { pageMetadata } from '@/lib/seo';
import styles from './careers.module.css';

export const metadata = pageMetadata({
  title: 'Careers | Aeroin EduTech',
  description: 'Find your place at Aeroin EduTech. Explore careers in aerospace education, technical training, marketing, business development, sales, and operations.',
  path: '/careers',
  keywords: ['aerospace careers', 'space technology jobs', 'aerospace engineering training'],
});

function mailto(subject: string) {
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`;
}

function ApplyLink({ subject, children = 'Apply Now', testId }: {
  subject: string; children?: React.ReactNode; testId?: string;
}) {
  return <a className={styles.button} href={mailto(subject)} data-testid={testId}>{children}<ArrowUpRight size={18} aria-hidden="true" /></a>;
}

const highlights = [
  { icon: CircuitBoard, title: 'Work on Real Technology', text: 'Contribute to aerospace, space technology, and STEM education programs.' },
  { icon: FlaskConical, title: 'Learn Through Practical Projects', text: 'Stay close to hands-on learning, technical projects, and real engineering questions.' },
  { icon: Users, title: 'Collaborate and Innovate', text: 'Bring your perspective to work that connects educators, learners, and institutions.' },
  { icon: TrendingUp, title: 'Grow with an Emerging Aerospace Team', text: 'Put your strengths to work as part of Aeroin’s growing education team.' },
];

export default function CareersPage() {
  return (
    <div className={styles.page} data-testid="careers-page">
      <section className={styles.hero} data-testid="careers-hero" aria-labelledby="careers-title">
        <div className={`container-shell ${styles.heroGrid}`}>
          <div>
            <h1 id="careers-title">Your Next Chapter.<br /><span>A World of Possibility.</span></h1>
            <p className={styles.lead}>Every student’s first breakthrough starts with a team. Bring your talent to the people making aerospace and STEM learning possible.</p>
            <p className={styles.intro}>{CAREERS_CONTENT.intro}</p>
            <a href="#openings" className={styles.button} data-testid="careers-view-openings">View Open Positions <ArrowDown size={18} aria-hidden="true" /></a>
          </div>
          <figure className={styles.heroVisual}>
            <div className={styles.imageLabel}><span>People behind the possibility</span><span aria-hidden="true">AE / 01</span></div>
            <div className={styles.photo}>
              <Image src="/assets/gallery/g1.webp" alt="Aeroin team members standing together at the Aeroin office" fill priority sizes="(min-width: 1024px) 46vw, 92vw" />
              <span className={styles.crosshair} aria-hidden="true">+</span>
            </div>
            <figcaption><span>A shared curiosity.<br /><strong>A collective ambition.</strong></span><Link href="/about">Meet Aeroin <ArrowUpRight size={17} aria-hidden="true" /></Link></figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.why} aria-labelledby="why-title">
        <div className="container-shell">
          <div className={styles.sectionHeader}><div><p className={styles.eyebrow}>01 / Life at Aeroin</p><h2 id="why-title">Why Work with Aeroin?</h2></div><p>Different strengths.<br />One shared passion for discovery.</p></div>
          <div className={styles.highlights}>{highlights.map(({ icon: Icon, title, text }) => <article key={title}><Icon size={27} strokeWidth={1.5} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></article>)}</div>
        </div>
      </section>

      <section id="openings" className={`container-shell ${styles.openings}`} aria-labelledby="openings-title">
        <div className={styles.sectionHeader}><div><p className={styles.eyebrow}>02 / Find your role</p><h2 id="openings-title">Current Openings</h2><p>We are currently looking for motivated individuals for the following positions.</p></div><span className={styles.count}>{CAREERS_CONTENT.jobs.length.toString().padStart(2, '0')} open positions</span></div>
        <div className={styles.jobList}>
          {CAREERS_CONTENT.jobs.map((job, index) => <article className={styles.job} key={job.short} data-testid={`career-job-${index}`}>
            <div className={styles.jobTop}><span className={styles.jobNumber} aria-hidden="true">{(index + 1).toString().padStart(2, '0')}</span><h3>{job.title}</h3><ApplyLink subject={`Application – ${job.short} – [Your Name]`} testId={`career-job-${index}-apply`} /></div>
            <details className={styles.details}><summary>Explore role & requirements <Plus size={18} aria-hidden="true" /></summary><div className={styles.jobBody}>
              <h4>About the Role</h4><p>{job.about}</p>
              <div className={styles.requirements}>{[{ title: 'Key Responsibilities', items: job.resp }, { title: 'Preferred Background', items: job.bg }].map(group => <div key={group.title}><h4>{group.title}</h4><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></div>)}</div>
              <div className={styles.subject}><h4>How to Apply</h4><p>Send your updated CV/resume with the subject: <strong>Application – {job.short} – [Your Name]</strong></p></div>
            </div></details>
          </article>)}
        </div>
      </section>

      <section className={styles.join} aria-labelledby="join-title"><div className="container-shell">
        <p className={styles.eyebrow}>03 / Take the next step</p><h2 id="join-title">How to Join Our Team</h2>
        <ol className={styles.process}>
          <li><span>01</span><h3>Explore Opportunities</h3><p>Find a role that connects your strengths with the work you want to do.</p></li>
          <li><span>02</span><h3>Submit Your Application</h3><p>Email your CV and a short introduction using the position name in your subject.</p></li>
          <li><span>03</span><h3>Connect with Our Team</h3><p>Use our recruitment email to share your interest or ask about an opportunity.</p></li>
        </ol>
        <div className={styles.application}>
          <div><h3>Interested in Joining Aeroin EduTech?</h3><p>If you are passionate about aerospace, space technology, engineering, STEM education, teaching, technical projects, marketing, business development, sales, or operations, we would be happy to hear from you.</p><p className={styles.sendLabel}>Please send the following to our recruitment email:</p><ul>{CAREERS_CONTENT.steps.map(step => <li key={step}>{step}</li>)}</ul></div>
          <div className={styles.contact}><Mail size={24} aria-hidden="true" /><h4>Recruitment Email</h4><a className={styles.email} href={`mailto:${SITE.email}`}>{SITE.email}</a><h4>Email Subject Format</h4><p>Application – [Position Name] – [Your Name]</p><ApplyLink subject="Application – [Position Name] – [Your Name]" testId="careers-send-application">Send Your Application</ApplyLink></div>
        </div>
      </div></section>

      <section className={`container-shell ${styles.final}`} aria-labelledby="future-title"><div className={styles.finalInner}>
        <div><p className={styles.eyebrow}>Keep the conversation open</p><h2 id="future-title">Don&apos;t See the Right Opportunity?</h2><p>Have a passion for aerospace, technology or education? We would still love to hear from you.</p><p className={styles.futureCopy}>We are always interested in connecting with talented individuals who are passionate about aerospace engineering, space technology, STEM education, research, innovation, and student development. Even if your specific profile does not match the current openings, you can still share your CV with us for future opportunities.</p></div>
        <ApplyLink subject="CV – Future Opportunities – [Your Name]" testId="careers-send-cv">Send Your CV</ApplyLink>
      </div></section>
    </div>
  );
}
