'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { animate, motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';

const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  text,
  dark = false,
  className = '',
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  text?: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={`max-w-3xl ${className}`}>
      <p
        className={`eyebrow mb-5 flex items-center gap-3 ${
          dark ? 'text-orange-300' : 'text-[#FF5A1F]'
        }`}
      >
        <span className={dark ? 'text-white/60' : 'text-[#0A1640]/50'}>
          /{index}
        </span>
        <span
          className={`h-px w-10 ${dark ? 'bg-white/30' : 'bg-[#0A1640]/25'}`}
        />
        {eyebrow}
      </p>
      <h2
        className={`font-display text-4xl font-semibold leading-[1.02] sm:text-5xl lg:text-6xl ${
          dark ? 'text-white' : 'text-[#0A1640]'
        }`}
      >
        {title}
      </h2>
      {text && (
        <p
          className={`mt-5 max-w-xl text-base md:text-lg ${
            dark ? 'text-white/75' : 'text-[#0A1640]/70'
          }`}
        >
          {text}
        </p>
      )}
    </Reveal>
  );
}

const BUTTON_VARIANTS = {
  primary: 'bg-[#0047FF] text-white hover:bg-[#0A1640]',
  accent: 'bg-[#FF5A1F] text-white hover:bg-[#0A1640]',
  ghost:
    'border border-[#0A1640]/20 text-[#0A1640] hover:border-[#0A1640] hover:bg-[#0A1640] hover:text-white',
  light: 'bg-white text-[#0A1640] hover:bg-[#FF5A1F] hover:text-white',
  outlineLight:
    'border border-white/30 text-white hover:bg-white hover:text-[#0A1640]',
} as const;

export function ArrowButton({
  href,
  children,
  variant = 'primary',
  className = '',
  testId,
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof BUTTON_VARIANTS;
  className?: string;
  testId?: string;
}) {
  return (
    <Link
      href={href}
      data-testid={testId}
      className={`group inline-flex shrink-0 items-center gap-3 whitespace-nowrap rounded-full py-2 pl-6 pr-2 text-sm font-semibold transition-colors duration-300 ${BUTTON_VARIANTS[variant]} ${className}`}
    >
      {children}
      <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15 transition-transform duration-500 group-hover:rotate-45">
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </Link>
  );
}

export function HeadlineLines({
  lines,
  className = '',
  delay = 0.15,
}: {
  lines: ReactNode[];
  className?: string;
  delay?: number;
}) {
  return (
    <span className={className}>
      {lines.map((line, index) => (
        <span
          key={index}
          className="block overflow-hidden pb-[0.06em] -mb-[0.06em]"
        >
          <motion.span
            className="block"
            initial={{ y: '110%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 1.1, ease: EASE, delay: delay + index * 0.12 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function CountUp({  value,
  suffix = '',
  testId,
}: {
  value: number;
  suffix?: string;
  testId?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 2,
      ease: EASE,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} data-testid={testId}>
      {display.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

export { ArrowUpRight };
