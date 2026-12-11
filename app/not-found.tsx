import Link from 'next/link';
import { ArrowButton } from '@/components/revamp/ui';

export default function NotFound() {
  return (
    <div className="noise relative overflow-hidden">
      <div className="blueprint absolute inset-0 opacity-60" />
      <div className="relative mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 py-24 text-center">
        <p className="eyebrow text-[#FF5A1F]">Error 404 · Lost in orbit</p>
        <h1 className="mt-4 font-display text-7xl font-semibold text-[#0A1640] sm:text-9xl">
          4<span className="text-[#0047FF]">0</span>4
        </h1>
        <p className="mt-4 max-w-md text-[#0A1640]/70">
          The page you are looking for has drifted out of range. Let&apos;s get
          you back on course.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ArrowButton href="/">Back to Home</ArrowButton>
          <ArrowButton href="/programs" variant="ghost">
            Explore Programs
          </ArrowButton>
        </div>
        <Link
          href="/contact"
          className="mt-6 text-sm font-semibold text-[#0047FF] underline underline-offset-4"
        >
          Contact support
        </Link>
      </div>
    </div>
  );
}
