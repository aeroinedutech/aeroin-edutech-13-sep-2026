// components/about/Contact.tsx
import Image from 'next/image';
import Link from 'next/link';

export default function Contact() {
  return (
    <section
      className="relative pb-24 md:pb-32 border-y border-[#14181F]/10"
      style={{ backgroundColor: '#F6F3EC' }}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-[1fr_0.6fr] lg:gap-16 items-start">
          {/* Left: Contact info */}
          <div>
            <p
              className="text-sm font-medium uppercase tracking-wider text-[#1F3A8A] mb-4"
            >
              / Contact
            </p>

            <address
              className="space-y-4 text-small text-[#5A5F6B]"
            >
              <p className="font-medium text-[#14181F]">
                <span className="font-medium text-[#14181F]">2nd Floor,</span>
                Kasturi Towers, Pearl Chambers,
              </p>
              <p>
                <span className="font-medium text-[#14181F]">21,</span>
                Rukmani Nagar, Perumbakkam,
              </p>
              <p>
                <span className="font-medium text-[#14181F]">Chennai,</span>
                Tamil Nadu 600100
              </p>

              <p
                className="mt-4 flex items-center gap-2 text-small text-[#5A5F6B]"
              >
                <span className="flex-1">Programs run online,</span>
                <span>or we come to you</span>
              </p>

              <p
                className="mt-4 text-small text-[#5A5F6B]"
              >
                <span className="font-medium text-[#14181F]">Ask us first</span>
                so someone is there before you visit.
              </p>
            </address>
          </div>

          {/* Right: Quick links */}
          <div>
            <p
              className="text-sm font-medium uppercase tracking-wider text-[#1F3A8A] mb-4"
            >
              / Quick Links
            </p>

            <nav className="space-y-3">
              <Link
                href="/programs"
                className="flex items-center gap-2 hover:text-[#E8431F] transition-colors"
              >
                Programs
                <svg
                  className="inline-block align-middle text-[#5A5F6B] ml-1 transition-transform duration-150"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M5 3h14v2H5V3zM5 12h14v2H5V12zM5 21h14v2H5v-2z" />
                </svg>
              </Link>

              <Link
                href="/research-internship"
                className="flex items-center gap-2 hover:text-[#E8431F] transition-colors"
              >
                Research Internship
                <svg
                  className="inline-block align-middle text-[#5A5F6B] ml-1 transition-transform duration-150"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M5 3h14v2H5V3zM5 12h14v2H5V12zM5 21h14v2H5v-2z" />
                </svg>
              </Link>

              <Link
                href="/careers"
                className="flex items-center gap-2 hover:text-[#E8431F] transition-colors"
              >
                Careers
                <svg
                  className="inline-block align-middle text-[#5A5F6B] ml-1 transition-transform duration-150"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M5 3h14v2H5V3zM5 12h14v2H5V12zM5 21h14v2H5v-2z" />
                </svg>
              </Link>

              <Link
                href="/contact?type=Institutional%20Partnership"
                className="flex items-center gap-2 hover:text-[#E8431F] transition-colors"
              >
                Partner With Us
                <svg
                  className="inline-block align-middle text-[#5A5F6B] ml-1 transition-transform duration-150"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M5 3h14v2H5V3zM5 12h14v2H5V12zM5 21h14v2H5v-2z" />
                </svg>
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
