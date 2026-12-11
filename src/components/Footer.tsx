import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, Instagram, MessageCircle } from 'lucide-react';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_BASE_URL,
  WHATSAPP_NUMBER_DISPLAY,
} from '../data/guesthouses';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

const FOOTER_LINKS = [
  { label: 'Stays', id: 'guesthouses' },
  { label: 'Atmosphere', id: 'mood' },
  { label: 'Booking', id: 'booking' },
  { label: 'About', id: 'about' },
  { label: 'House Rules', id: 'house-rules' },
];

export function Footer({ onNavigate }: FooterProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <footer id="site-footer" className="bg-[#211E1A] text-[#FAF8F4]">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
        {/* Final Headline CTA */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start justify-between gap-6 border-b border-white/12 pb-14 sm:flex-row sm:items-end"
        >
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E5C294]">
              Hrajel Guesthouses
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
              Your Escape Awaits.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('booking')}
            className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#FAF8F4] px-7 py-3.5 text-sm font-semibold text-[#1C1B19] shadow-[0_12px_30px_rgba(0,0,0,0.22)] transition-all duration-300 hover:scale-[1.02] hover:bg-[#EDE6DA] active:scale-[0.98]"
          >
            <Calendar className="h-4 w-4 text-[#B68B59]" />
            <span>Book Your Stay</span>
          </button>
        </motion.div>

        {/* Middle Info Grid */}
        <div className="grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12">
          {/* Official Brand Identity */}
          <div className="lg:col-span-5">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('hero');
              }}
              aria-label="Hrajel Guesthouses — Scroll to top"
              className="inline-block focus:outline-none"
            >
              <BrandLogo className="h-14 w-auto sm:h-16" eager={false} />
            </a>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
              A quiet boutique retreat in the heart of Hrajel — offering comfort,
              privacy, and serene natural surroundings.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="text-sm text-white/75 transition-colors duration-200 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:col-span-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45">
              Connect
            </h3>
            <div className="mt-5 space-y-3.5">
              <a
                href={WHATSAPP_BASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 text-sm text-white/80 transition-colors duration-200 hover:text-white"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/8 text-[#E5C294]">
                  <MessageCircle className="h-4 w-4" />
                </span>
                <span>WhatsApp: {WHATSAPP_NUMBER_DISPLAY}</span>
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 text-sm text-white/80 transition-colors duration-200 hover:text-white"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/8 text-[#E5C294]">
                  <Instagram className="h-4 w-4" />
                </span>
                <span>{INSTAGRAM_HANDLE}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Hrajel Guesthouses. All rights reserved.</p>
          <p>Hrajel · Lebanon</p>
        </div>
      </div>
    </footer>
  );
}
