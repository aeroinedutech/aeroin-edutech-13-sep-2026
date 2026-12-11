'use client';

import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';

import { useRef } from 'react';
import { ArrowButton, CountUp } from './ui';

const EASE = [0.22, 1, 0.36, 1] as const;

function OrbitArt() {
  return (
    <svg
      viewBox="0 0 600 600"
      className="pointer-events-none absolute -inset-[12%] h-[124%] w-[124%]"
      aria-hidden="true"
    >
      <g className="spin-slow" style={{ transformOrigin: '300px 300px' }}>
        <circle
          cx="300"
          cy="300"
          r="290"
          fill="none"
          stroke="#0A1640"
          strokeOpacity="0.14"
          strokeDasharray="2 8"
        />
        <circle cx="590" cy="300" r="7" fill="#FF5A1F" />
      </g>
      <g className="spin-rev" style={{ transformOrigin: '300px 300px' }}>
        <ellipse
          cx="300"
          cy="300"
          rx="250"
          ry="110"
          fill="none"
          stroke="#0047FF"
          strokeOpacity="0.25"
        />
        <circle cx="50" cy="300" r="5" fill="#0047FF" />
      </g>
    </svg>
  );
}

function HeroVisual({
  scrollYProgress,
}: {
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress'];
}) {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [9, -9]), {
    stiffness: 110,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-11, 11]), {
    stiffness: 110,
    damping: 18,
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '14%']);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.4, ease: EASE, delay: 0.3 }}
      className="relative mx-auto w-full max-w-[520px] [perspective:1200px]"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-testid="hero-visual"
    >
      <OrbitArt />
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative"
      >
        <div className="clip-notch relative aspect-[4/5] overflow-hidden bg-[#0A1640]">
          <motion.img
            style={{ y: imageY }}
            src="/assets/hero.webp"
            decoding="async"
            width={1000}
            height={1250}
            alt="Aeroin EduTech learners exploring aerospace technology"
            className="h-[115%] w-full scale-110 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#0047FF]/35 via-transparent to-[#FF5A1F]/10 mix-blend-multiply" />
          <span className="eyebrow absolute right-5 top-24 hidden origin-right rotate-90 text-white/80 sm:block">
            Mission · Learn · Build
          </span>
        </div>

        <div
          style={{ transform: 'translateZ(70px)' }}
          className="absolute left-3 bottom-10 rounded-2xl border border-white/60 bg-white/85 px-5 py-4 shadow-[0_20px_50px_-20px_rgba(10,22,64,0.4)] backdrop-blur-xl sm:-left-10"
        >
          <p className="font-display text-3xl font-semibold text-[#0A1640]">
            <CountUp value={7000} suffix="+" testId="hero-learners-count" />
          </p>
          <p className="text-xs font-medium text-[#0A1640]/70">
            Space Tech Learners
          </p>
        </div>

        <div
          style={{ transform: 'translateZ(110px)' }}
          className="absolute right-3 top-6 flex items-center gap-3 rounded-2xl bg-[#0A1640] px-4 py-3 text-white shadow-2xl sm:-right-8"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/isro.png"
            alt="ISRO"
            className="h-9 w-9 rounded-full bg-white object-contain p-1"
          />
          <div>
            <p className="text-xs text-white/70">Registered</p>
            <p className="text-sm font-semibold">Space Tutor</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -90]);

  const lines = [
    'Empowering',
    <span key="space" className="text-[#0047FF]">
      Space
    </span>,
    <span key="edutech">
      <span className="text-outline">Edu</span>Tech
      <span className="text-[#FF5A1F]">.</span>
    </span>,
  ];

  return (
    <section
      ref={sectionRef}
      className="noise relative overflow-hidden pb-16 pt-32 sm:pt-40"
      data-testid="hero-section"
    >
      <div className="blueprint absolute inset-0 [mask-image:radial-gradient(ellipse_at_30%_40%,black_30%,transparent_75%)]" />
      <div className="absolute -right-40 top-20 h-[520px] w-[520px] rounded-full bg-[#0047FF]/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 sm:px-10 lg:grid-cols-12">
        <motion.div style={{ y: textY }} className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#0A1640]/10 bg-white/80 py-1.5 pl-1.5 pr-4 backdrop-blur"
            data-testid="hero-isro-badge"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/isro.png"
              alt="ISRO"
              className="h-7 w-7 rounded-full bg-white object-contain"
            />
            <span className="text-xs font-semibold text-[#0A1640]">
              ISRO Registered Space Tutor
            </span>
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF5A1F]" />
          </motion.div>

          <h1
            className="font-display text-[3.4rem] font-semibold leading-[0.9] text-[#0A1640] sm:text-7xl lg:text-[7.4rem]"
            data-testid="hero-heading"
          >
            {lines.map((line, index) => (
              <span
                key={index}
                className="block overflow-hidden pb-[0.06em] -mb-[0.06em]"
              >
                <motion.span
                  className="block"
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{
                    duration: 1.1,
                    ease: EASE,
                    delay: 0.15 + index * 0.12,
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7 }}
            className="mt-8 max-w-xl text-base leading-relaxed text-[#0A1640]/75 md:text-lg"
          >
            India&apos;s Leading Aerospace Edutech Company with Practical,
            industry-aligned education in space technology, aerospace, AI,
            robotics and satellite systems led by experts and designed for the
            next generation of space innovators.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.85 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <ArrowButton
              href="/programs"
              testId="hero-explore-programs-btn"
            >
              Explore Programs
            </ArrowButton>
            <ArrowButton
              href="/research-internship"
              variant="ghost"
              testId="hero-research-btn"
            >
              Research Internship
            </ArrowButton>
          </motion.div>
        </motion.div>

        <div className="lg:col-span-5">
          <HeroVisual scrollYProgress={scrollYProgress} />
        </div>
      </div>

      <div className="relative mx-auto mt-20 flex max-w-7xl items-center justify-between border-t border-[#0A1640]/10 px-6 pt-6 sm:px-10">
        <div className="flex flex-wrap gap-x-8 gap-y-2">
          {['Learn', 'Build', 'Research', 'Innovate'].map((item, index) => (
            <span key={item} className="eyebrow text-[#0A1640]/70">
              <span className="text-[#FF5A1F]">0{index + 1}</span> {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
