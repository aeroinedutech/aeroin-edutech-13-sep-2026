// components/about/Programs.tsx
import Link from 'next/link';

export default function Programs() {
  return (
    <section
      className="relative pb-24 md:pb-32 border-y border-[#14181F]/10"
      style={{ backgroundColor: '#F6F3EC' }}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-[1fr_0.55fr] lg:gap-16 items-start">
          {/* Left: Programs list */}
          <div>
            <p
              className="text-sm font-medium uppercase tracking-wider text-[#1F3A8A] mb-4"
            >
              / Programs
            </p>

            <ol className="space-y-4">
              <li>
                <h3
                  className="text-base font-semibold text-[#14181F] hover:text-[#E8431F] transition-colors"
                >
                  Skilling Programs (15 days to 3 months)
                </h3>
                <p
                  className="text-small text-[#5A5F6B]"
                >
                  Live mentor-led sessions with a defined project brief. Ideal for
                  school students, college students, and working professionals.
                </p>
              </li>

              <li>
                <h3
                  className="text-base font-semibold text-[#14181F] hover:text-[#E8431F] transition-colors"
                >
                  Boot Camps (3 to 5 days)
                </h3>
                <p
                  className="text-small text-[#5A5F6B]"
                >
                  Intensive build sessions for school and college groups. Finish
                  with a working model or demo reviewed by a mentor.
                </p>
              </li>

              <li>
                <h3
                  className="text-base font-semibold text-[#14181F] hover:text-[#E8431F] transition-colors"
                >
                  Ideation Workshops (1 to 2 days)
                </h3>
                <p
                  className="text-small text-[#5A5F6B]"
                >
                  Concept development and feasibility notes for college students
                  and professionals. One- to two-day focused sessions.
                </p>
              </li>

              <li>
                <h3
                  className="text-base font-semibold text-[#14181F] hover:text-[#E8431F] transition-colors"
                >
                  Faculty Development
                </h3>
                <p
                  className="text-small text-[#5A5F6B]"
                >
                  Arranged with departments. Session plans, lab exercises, and
                  assessment ideas for faculty and teaching staff.
                </p>
              </li>

              <li>
                <h3
                  className="text-base font-semibold text-[#14181F] hover:text-[#E8431F] transition-colors"
                >
                  Value Added Programs
                </h3>
                <p
                  className="text-small text-[#5A5F6B]"
                >
                  Aligned to your semester timetable for colleges and universities.
                  A module that fits your existing curriculum.
                </p>
              </li>

              <li>
                <h3
                  className="text-base font-semibold text-[#14181F] hover:text-[#E8431F] transition-colors"
                >
                  Space Lab Setup
                </h3>
                <p
                  className="text-small text-[#5A5F6B]"
                >
                  Planning plus installation for schools and colleges. A complete
                  lab plan, equipment specification, and staff training.
                </p>
              </li>

              <li>
                <h3
                  className="text-base font-semibold text-[#14181F] hover:text-[#E8431F] transition-colors"
                >
                  Research Internship (3 months)
                </h3>
                <p
                  className="text-small text-[#5A5F6B]"
                >
                  Research work with manuscript and submission guidance. Students
                  complete a research project with mentor review and writing support.
                </p>
              </li>
            </ol>
          </div>

          {/* Right: Key stats */}
          <div>
            <p
              className="text-sm font-medium uppercase tracking-wider text-[#1F3A8A] mb-4"
            >
              / Impact
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p
                  className="text-4xl md:text-5xl font-serif font-medium text-[#14181F]"
                >
                  24
                </p>
                <p
                  className="text-small text-[#5A5F6B]"
                >
                  Programs
                </p>
              </div>
              <div>
                <p
                  className="text-4xl md:text-5xl font-serif font-medium text-[#14181F]"
                >
                  7
                </p>
                <p
                  className="text-small text-[#5A5F6B]"
                >
                  Formats
                </p>
              </div>
              <div>
                <p
                  className="text-4xl md:text-5xl font-serif font-medium text-[#14181F]"
                >
                  1000+
                </p>
                <p
                  className="text-small text-[#5A5F6B]"
                >
                  Alumni
                </p>
              </div>
              <div>
                <p
                  className="text-4xl md:text-5xl font-serif font-medium text-[#14181F]"
                >
                  15
                </p>
                <p
                  className="text-small text-[#5A5F6B]"
                >
                  Mentors
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
