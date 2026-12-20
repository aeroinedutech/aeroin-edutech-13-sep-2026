// components/about/History.tsx
import Image from 'next/image';

export default function History() {
  return (
    <section
      className="relative pb-24 md:pb-32 border-y border-[#14181F]/10"
      style={{ backgroundColor: '#F6F3EC' }}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-[1fr_0.55fr] lg:gap-16 items-start">
          {/* Right: Timeline / milestones */}
          <div>
            <p
              className="text-sm font-medium uppercase tracking-wider text-[#1F3A8A] mb-4"
            >
              / Milestones
            </p>

            <div className="space-y-4">
              {/* Milestone 1 */}
              <div className="flex items-start gap-4">
                <div
                  className="flex-shrink-0 rounded-full bg-[#1F3A8A] w-8 h-8 flex items-center justify-center text-white font-medium text-xs"
                >
                  01
                </div>
                <div>
                  <h3
                    className="text-base font-semibold text-[#14181F]"
                  >
                    ISRO Registered Space Tutor
                  </h3>
                  <p
                    className="text-small text-[#5A5F6B]"
                  >
                    Government-recognized status for space education programs
                  </p>
                </div>
              </div>

              {/* Milestone 2 */}
              <div className="flex items-start gap-4">
                <div
                  className="flex-shrink-0 rounded-full bg-[#1F3A8A] w-8 h-8 flex items-center justify-center text-white font-medium text-xs"
                >
                  02
                </div>
                <div>
                  <h3
                    className="text-base font-semibold text-[#14181F]"
                  >
                  </h3>
                  <p
                    className="text-small text-[#5A5F6B]"
                  >
                    Program expansion across India
                  </p>
                </div>
              </div>

              {/* Milestone 3 */}
              <div className="flex items-start gap-4">
                <div
                  className="flex-shrink-0 rounded-full bg-[#1F3A8A] w-8 h-8 flex items-center justify-center text-white font-medium text-xs"
                >
                  03
                </div>
                <div>
                  <h3
                    className="text-base font-semibold text-[#14181F]"
                  >
                  </h3>
                  <p
                    className="text-small text-[#5A5F6B]"
                  >
                  </p>
                </div>
              </div>

              {/* Milestone 4 */}
              <div className="flex items-start gap-4">
                <div
                  className="flex-shrink-0 rounded-full bg-[#1F3A8A] w-8 h-8 flex items-center justify-center text-white font-medium text-xs"
                >
                  04
                </div>
                <div>
                  <h3
                    className="text-base font-semibold text-[#14181F]"
                  >
                  </h3>
                  <p
                    className="text-small text-[#5A5F6B]"
                  >
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Left: About card */}
          <div>
            <p
              className="text-sm font-medium uppercase tracking-wider text-[#1F3A8A] mb-4"
            >
              / About Aeroin EduTech
            </p>

            <h3
              className="text-2xl md:text-3xl font-serif font-medium text-[#14181F] mb-4"
            >
              Education division of
              <span className="text-[#E8431F]">Aeroin SpaceTech Pvt. Ltd.</span>
            </h3>

            <p
              className="text-base leading-relaxed text-[#5A5F6B] mb-6"
            >
              Aeroin EduTech delivers live, project-based programs in aerospace and
              space technology for students and professionals. Our curriculum is
              designed by engineers, for engineers — focusing on what you can build,
              not just what you can read about.
            </p>

            <div className="grid grid-cols-2 gap-3 text-small">
              <div>
                <p className="font-medium text-[#14181F]">ISRO Registered</p>
                <p className="text-[#5A5F6B]">Space Tutor</p>
              </div>
              <div>
                <p className="font-medium text-[#14181F]">Perumbakkam, Chennai</p>
                <p className="text-[#5A5F6B]">Tamil Nadu 600100</p>
              </div>
              <div>
                <p className="font-medium text-[#14181F]">Online & On Campus</p>
                <p className="text-[#5A5F6B]"> programs available</p>
              </div>
              <div>
                <p className="font-medium text-[#14181F]">24 Programs</p>
                <p className="text-[#5A5F6B]">in 7 formats</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
