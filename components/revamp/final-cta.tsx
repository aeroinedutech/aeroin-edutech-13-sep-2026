'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowButton } from './ui';

export function FinalCta() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);

  return (
    <section
      ref={ref}
      className="px-3 py-3 sm:px-6 sm:py-6"
      data-testid="final-cta-section"
    >
      <div className="clip-notch relative overflow-hidden bg-[#0A1640] px-6 py-24 sm:px-16 lg:py-36">
        <motion.img
          style={{ y: imageY }}
          src="/assets/cta.webp"
          loading="lazy"
          decoding="async"
          alt="Rocket launch"
          className="absolute inset-0 h-[125%] w-full scale-110 object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1640] via-[#0A1640]/80 to-transparent" />
        <div className="relative max-w-2xl">
          <p className="eyebrow text-orange-300">
            T-minus · Your launch window
          </p>
          <h2 className="mt-6 font-display text-4xl font-semibold leading-[1] text-white sm:text-6xl lg:text-7xl">
            Ready to start your space journey?
          </h2>
          <p className="mt-6 max-w-lg text-base text-white/80 md:text-lg">
            Explore our programs and enroll today. Choose your program duration,
            pay securely, and take the first step toward building the future of
            space technology.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ArrowButton
              href="/programs"
              variant="accent"
              testId="cta-explore-programs"
            >
              Explore Programs
            </ArrowButton>
            <ArrowButton
              href="/about"
              variant="outlineLight"
              testId="cta-learn-about"
            >
              Learn About Aeroin
            </ArrowButton>
          </div>
        </div>
      </div>
    </section>
  );
}
