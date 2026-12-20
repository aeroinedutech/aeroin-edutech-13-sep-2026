'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';
import { NAV_LINKS, OFFER_LINKS } from '@/lib/revamp-data';
import { ArrowButton } from './ui';

function navLinkClass(active: boolean) {
  return `relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300 xl:px-4 ${
    active
      ? 'bg-[#0047FF]/10 text-[#0047FF]'
      : 'text-[#0A1640]/80 hover:text-[#0A1640]'
  }`;
}

function OfferDropdown() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const active = OFFER_LINKS.some(
    (item) => item.href !== '/programs' && pathname.startsWith(item.href),
  );

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        data-testid="nav-what-we-offer"
        onClick={() => setOpen((value) => !value)}
        className={`${navLinkClass(active)} flex items-center gap-1`}
      >
        What We Offer{' '}
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-300 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3"
            data-testid="nav-offer-menu"
          >
            <div className="grid grid-cols-2 gap-1 rounded-[1.4rem] border border-[#0A1640]/10 bg-white p-2 shadow-[0_24px_60px_-20px_rgba(10,22,64,0.3)]">
              {OFFER_LINKS.map((item, index) => (
                <Link
                  key={item.slug}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  data-testid={`nav-offer-${item.slug}`}
                  className="group flex gap-3 rounded-xl p-3 transition-colors hover:bg-[#F5F6F2]"
                >
                  <span className="font-mono-tech text-xs text-[#FF5A1F]">
                    0{index + 1}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-[#0A1640] group-hover:text-[#0047FF]">
                      {item.title}
                    </span>
                    <span className="mt-0.5 block text-xs leading-snug text-[#0A1640]/65">
                      {item.text}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MobileMenu() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      className="mx-auto mt-2 max-h-[80vh] w-full max-w-[1440px] overflow-y-auto rounded-[1.6rem] border border-white/60 bg-white/95 p-4 shadow-xl backdrop-blur-xl lg:hidden"
      data-testid="nav-mobile-menu"
    >
      {NAV_LINKS.filter((link) => !link.menu).map((link, index) => (
        <Link
          key={link.href}
          href={link.href}
          className="flex items-center justify-between border-b border-[#0A1640]/10 px-2 py-3.5 font-display text-xl font-medium text-[#0A1640]"
        >
          {link.label}
          <span className="font-mono-tech text-xs text-[#0A1640]/50">
            0{index + 1}
          </span>
        </Link>
      ))}

      <p className="eyebrow mt-5 px-2 text-[#FF5A1F]">What We Offer</p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {OFFER_LINKS.map((item) => (
          <Link
            key={item.slug}
            href={item.href}
            className="rounded-xl bg-[#F5F6F2] px-3 py-3 text-sm font-semibold text-[#0A1640]"
          >
            {item.title}
          </Link>
        ))}
      </div>
      <ArrowButton href="/programs" className="mt-4">
        Explore Programs
      </ArrowButton>
    </motion.div>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 lg:px-0"
      data-testid="site-header"
    >
      <nav
        className={`mx-auto flex w-full max-w-[1440px] items-center justify-between rounded-full border px-4 py-2.5 transition-[background-color,box-shadow,border-color] duration-500 sm:px-6 lg:w-[92%] ${
          scrolled || mobileOpen
            ? 'border-white/60 bg-white/80 shadow-[0_8px_32px_rgba(10,22,64,0.08)] backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
      >
        <Link href="/" data-testid="nav-logo" className="flex items-center">
          <Image
            src="/assets/logo-dark.png"
            alt="Aeroin EduTech"
            width={180}
            height={40}
            priority
            className="h-9 w-auto sm:h-10"
          />
        </Link>

        <div className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((link) =>
            link.menu ? (
              <OfferDropdown key="offer" />
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={navLinkClass(isActive(link.href))}
              >
                {link.label}
              </Link>
            ),
          )}
        </div>

        <div className="hidden lg:block">
          <ArrowButton href="/programs" testId="nav-cta-explore">
            Explore Programs
          </ArrowButton>
        </div>

        <button
          type="button"
          data-testid="nav-mobile-toggle"
          onClick={() => setMobileOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center rounded-full bg-[#0A1640] text-white lg:hidden"
          aria-label="Menu"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </nav>

      <AnimatePresence>{mobileOpen && <MobileMenu />}</AnimatePresence>
    </header>
  );
}
