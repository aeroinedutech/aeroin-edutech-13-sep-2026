'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { HeadlineLines } from './ui';

export function PageHero({
  eyebrow,
  lines,
  text,
  children,
  testId,
}: {
  eyebrow: string;
  lines: ReactNode[];
  text?: ReactNode;
  children?: ReactNode;
  testId?: string;
}) {
  return (
    <section
      className="noise relative overflow-hidden pb-16 pt-36 sm:pt-44"
      data-testid={testId}
    >
      <div className="blueprint absolute inset-0 [mask-image:radial-gradient(ellipse_at_20%_30%,black_30%,transparent_75%)]" />
      <div className="absolute -right-32 top-10 h-[420px] w-[420px] rounded-full bg-[#FF5A1F]/10 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-10">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="eyebrow mb-6 text-[#FF5A1F]"
        >
          {eyebrow}
        </motion.p>
        <h1 className="max-w-5xl font-display text-5xl font-semibold leading-[0.95] text-[#0A1640] sm:text-6xl lg:text-[5.5rem]">
          <HeadlineLines lines={lines} />
        </h1>
        {text && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-8 max-w-2xl text-base leading-relaxed text-[#0A1640]/75 md:text-lg"
          >
            {text}
          </motion.p>
        )}
        {children}
      </div>
    </section>
  );
}
