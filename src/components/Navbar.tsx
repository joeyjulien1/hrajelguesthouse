import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Instagram, Menu, X } from 'lucide-react';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../data/guesthouses';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'Stays', id: 'guesthouses', index: '01' },
  { label: 'About', id: 'about', index: '02' },
  { label: 'House Rules', id: 'house-rules', index: '03' },
];

export function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto transition-all duration-500 ease-out ${
          scrolled ? 'max-w-5xl' : 'max-w-7xl'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className={`flex items-center justify-between rounded-full border transition-all duration-500 ease-out ${
            scrolled
              ? 'border-white/12 bg-[#23201C]/90 px-4 py-2 text-[#FAF8F4] shadow-[0_18px_48px_rgba(16,14,12,0.28)] backdrop-blur-xl sm:px-6 sm:py-2.5'
              : 'border-transparent bg-transparent px-2 py-1.5 text-white sm:px-4 sm:py-2'
          }`}
        >
          {/* Official Brand Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('hero');
            }}
            aria-label="Hrajel Guesthouses — Back to top"
            className={`group flex shrink-0 items-center rounded-full transition-all duration-300 hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
              scrolled
                ? 'px-1 py-0.5'
                : 'border border-white/18 bg-[#23201C]/62 px-3 py-1.5 backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.22)]'
            }`}
          >
            <BrandLogo className="h-9 w-auto sm:h-10 md:h-11" />
          </a>

          {/* Desktop Links */}
          <div
            className={`hidden items-center gap-8 rounded-full transition-all duration-500 md:flex ${
              scrolled
                ? 'px-2'
                : 'border border-white/15 bg-[#161412]/30 px-7 py-2.5 backdrop-blur-md'
            }`}
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className="relative text-[13.5px] font-medium tracking-wide text-white/88 transition-colors duration-200 hover:text-white after:absolute after:-bottom-1 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#E5C294] after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Desktop Right Actions */}
          <div className="hidden items-center gap-2.5 md:flex">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Follow Hrajel Guesthouses on Instagram (${INSTAGRAM_HANDLE})`}
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 ${
                scrolled
                  ? 'border-white/12 bg-white/6 text-white/90 hover:border-white/25 hover:bg-white/14 hover:text-white'
                  : 'border-white/20 bg-[#161412]/30 text-white/95 backdrop-blur-md hover:border-white/40 hover:bg-[#161412]/50'
              }`}
            >
              <Instagram className="h-[17px] w-[17px]" strokeWidth={1.85} />
            </a>

            <button
              type="button"
              onClick={() => handleLinkClick('booking')}
              className={`rounded-full px-5 py-2.5 text-[13.5px] font-semibold tracking-tight transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] ${
                scrolled
                  ? 'bg-[#FAF8F4] text-[#1C1B19] shadow-[0_6px_18px_rgba(0,0,0,0.2)] hover:bg-[#EDE6DA]'
                  : 'bg-[#FAF8F4] text-[#1C1B19] shadow-[0_10px_28px_rgba(0,0,0,0.28)] hover:bg-[#EDE6DA]'
              }`}
            >
              Book Now
            </button>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Hrajel Guesthouses Instagram (${INSTAGRAM_HANDLE})`}
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                scrolled
                  ? 'border-white/12 bg-white/8 text-white/90'
                  : 'border-white/22 bg-[#161412]/38 text-white backdrop-blur-md'
              }`}
            >
              <Instagram className="h-4 w-4" strokeWidth={1.85} />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                scrolled
                  ? 'border-white/15 bg-white/12 text-white'
                  : 'border-white/25 bg-[#161412]/45 text-white backdrop-blur-md'
              }`}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Luxury Glass Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2.5 overflow-hidden rounded-[1.75rem] border border-white/12 bg-[#1D1B18]/96 p-5 text-[#FAF8F4] shadow-[0_28px_60px_rgba(12,11,10,0.45)] backdrop-blur-2xl md:hidden"
            >
              <div className="flex flex-col divide-y divide-white/8">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className="group flex items-center justify-between py-3.5 transition-colors hover:text-[#E5C294]"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[11px] tracking-widest text-[#E5C294]/80">
                        {item.index}
                      </span>
                      <span className="font-display text-lg font-medium tracking-tight">
                        {item.label}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-white/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E5C294]" />
                  </a>
                ))}

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-3.5 text-white/85 transition-colors hover:text-[#E5C294]"
                >
                  <div className="flex items-center gap-3">
                    <Instagram className="h-4 w-4 text-[#E5C294]" />
                    <span className="font-display text-base font-medium">
                      {INSTAGRAM_HANDLE}
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/40" />
                </a>
              </div>

              <div className="mt-4 pt-2">
                <button
                  type="button"
                  onClick={() => handleLinkClick('booking')}
                  className="w-full rounded-full bg-[#FAF8F4] px-6 py-3.5 text-center text-sm font-semibold text-[#1C1B19] shadow-[0_10px_25px_rgba(0,0,0,0.25)] transition-transform active:scale-[0.98]"
                >
                  Book Now
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
