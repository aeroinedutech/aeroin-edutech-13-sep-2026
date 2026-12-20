// components/about/Founders.tsx
import Image from 'next/image';
import Link from 'next/link';

// Team members - LinkedIn profile URLs for photos
const TEAM = [
  {
    name: 'MS Ragul',
    role: 'Founder of The Aeroin Groups',
    linkedin: 'https://www.linkedin.com/in/ragulms',
  },
  {
    name: 'Thirunavukkarasu R',
    role: 'CEO of Aeroin EduTech',
    linkedin: 'https://www.linkedin.com/in/thirunavukkarasu-r-9b2719227',
  },
  {
    name: 'Deepak Paramanantham',
    role: 'Human Resource Manager',
    linkedin: 'https://www.linkedin.com/in/deepakparamanantham',
  },
]

// Core promises
const PROMISES = [
  'Live sessions with a mentor — no recorded playlist standing in for a teacher.',
  'A defined project, reviewed by the mentor; certificate issued after submission.',
  'Programs run live online, or we come to your institution.',
]

// Boundaries clearly stated
const BOUNDARIES = [
  'We do not run a placement desk and we do not promise employment. We focus on project experience, research exposure and a certificate you can show.',
  'We do not promise a published paper. The research internship covers writing and submission guidance; acceptance depends on peer review.',
]

export default function Founders() {
  return (
    <section
      className="relative pb-24 md:pb-32 border-y border-[#14181F]/10"
      style={{ backgroundColor: '#F6F3EC' }}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-[1fr_0.6fr] lg:gap-16 md:grid-cols-2 items-start">
          {/* Left: Team grid */}
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-[#1F3A8A] mb-4">
              / Team
            </p>

            <div className="space-y-5">
              {TEAM.map((member) => (
                <div
                  key={member.name}
                  className="flex items-center gap-4 border rounded border-[#14181F]/15 p-5 hover:border-[#E8431F]/25 transition-colors"
                >
                  <Image
                    src={member.linkedin}
                    alt={`${member.name}, ${member.role}`}
                    loading="lazy"
                    className="rounded-full object-cover w-20 h-20 flex-shrink-0 border-0"
                    style={{ objectFit: 'cover' }}
                  />

                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-serif font-medium text-[#14181F] truncate">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-small text-[#5A5F6B]">
                      {member.role}
                    </p>
                  </div>
                </div>
              ))}

              <div className="mt-5 pt-4 border-t border-[#14181F]/10">
                <Link
                  href="/careers"
                  className="text-sm font-medium text-[#1F3A8A] hover:text-[#E8431F] underline underline-offset-2"
                >
                  View all opportunities
                  <svg
                    className="inline-block align-middle text-[#1F3A8A] ml-1 transition-transform duration-150"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M7 10l5 5 5-5M7 14l5-5 5-5" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Core promises */}
            <div
              className="mt-8 p-6 rounded rounded-[8px] border border-[#14181F]/20 bg-white/[0.03] mb-6"
            >
              <p className="text-small text-[#5A5F6B] mb-3">Core promises:</p>
              <ol className="space-y-2 text-small text-[#5A5F6B]">
                {PROMISES.map((promise, i) => (
                  <li key={i}>
                    <span className="font-medium text-[#14181F]">•</span>
                    {promise}
                  </li>
                ))}
              </ol>
            </div>

            {/* Boundaries */}
            <div
              className="p-6 rounded rounded-[8px] border border-[#E8431F]/30 bg-white/[0.02] mb-6"
            >
              <p className="text-small text-[#E8431F] mb-3">Our boundaries:</p>
              <ol className="space-y-2 text-small text-[#E8431F]">
                {BOUNDARIES.map((boundary, i) => (
                  <li key={i}>
                    <span className="font-medium text-[#E8431F]">•</span>
                    {boundary}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right: Mission statement */}
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-[#1F3A8A] mb-4">
              / Mission
            </p>

            <p className="text-lg md:text-xl leading-relaxed text-[#5A5F6B] mb-6">
              We believe engineering education should be built on mentor reviewed
              projects, not slides alone. Our mission is to bridge the gap between
              academic theory and real world aerospace engineering by delivering
              live, project based programs that prepare students for meaningful
              careers in the space industry.
            </p>

            <ul className="space-y-3 text-small text-[#5A5F6B]">
              <li>
                <span className="font-medium text-[#14181F]">Live sessions</span>
                with industry-active mentors
              </li>
              <li>
                <span className="font-medium text-[#14181F]">Project based</span>
                learning  every program ends with a submitted project
              </li>
              <li>
                <span className="font-medium text-[#14181F]">ISRO Registered</span>
                Space Tutor with government recognized curriculum
              </li>
              <li>
                <span className="font-medium text-[#14181F]">Online or on campus</span>
                delivery with the same curriculum quality
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
