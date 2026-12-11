'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ECOSYSTEM } from '@/lib/revamp-data';
import { SectionHeading } from './ui';

export function Ecosystem({ index = '08' }: { index?: string }) {
  const [active, setActive] = useState('partners');
  const current =
    ECOSYSTEM.find((category) => category.key === active) ?? ECOSYSTEM[0];

  return (
    <section
      className="bg-white py-24 lg:py-36"
      data-testid="ecosystem-section"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <SectionHeading
          index={index}
          eyebrow="Esteemed Partners & Collaborations"
          title="Esteemed Partners & Collaborations"
          text="Organizations we proudly collaborate with across the space and technology ecosystem."
        />

        <div className="mt-10 flex flex-wrap gap-2">
          {ECOSYSTEM.map((category) => (
            <button
              key={category.key}
              type="button"
              onClick={() => setActive(category.key)}
              data-testid={`ecosystem-tab-${category.key}`}
              className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300 ${
                active === category.key
                  ? 'text-white'
                  : 'text-[#0A1640] hover:bg-[#0A1640]/5'
              }`}
            >
              {active === category.key && (
                <motion.span
                  layoutId="eco-pill"
                  className="absolute inset-0 -z-0 rounded-full bg-[#0A1640]"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">
                {category.label}{' '}
                <span className="font-mono-tech text-xs opacity-60">
                  {category.items.length}
                </span>
              </span>
            </button>
          ))}
        </div>

        <p
          className="mt-6 font-display text-xl font-semibold text-[#0A1640]"
          data-testid="ecosystem-heading"
        >
          {current.heading}
        </p>
        <p className="mt-1 max-w-xl text-sm text-[#0A1640]/70">
          {current.text}
        </p>

        <motion.div
          key={active}
          initial={{ opacity: 0.4, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
        >
          {current.items.map((item) => (
            <div
              key={item.name}
              title={item.name}
              data-testid="ecosystem-logo"
              className={`group flex aspect-[3/2] flex-col items-center justify-center gap-2 rounded-2xl border p-5 transition-colors duration-300 ${
                item.dark
                  ? 'border-[#0A1640] bg-[#0A1640] hover:bg-[#0047FF]'
                  : 'border-[#0A1640]/10 bg-[#F5F6F2] hover:border-[#0047FF]/40 hover:bg-white'
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.name}
                loading="lazy"
                className={`max-h-[60%] max-w-[80%] object-contain transition-[filter] duration-500 ${
                  item.dark ? '' : 'grayscale group-hover:grayscale-0'
                }`}
              />
              {active === 'schools' && (
                <span className="text-center text-xs font-medium text-[#0A1640]/70">
                  {item.name}
                </span>
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
