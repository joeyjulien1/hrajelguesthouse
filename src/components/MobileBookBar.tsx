import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, MessageCircle } from 'lucide-react';
import { WHATSAPP_BASE_URL } from '../data/guesthouses';

interface MobileBookBarProps {
  onBook: () => void;
}

/**
 * Sticky phone-only booking bar. Shows once the hero is passed and hides
 * while the booking form or footer is on screen, so it never covers them.
 */
export function MobileBookBar({ onBook }: MobileBookBarProps) {
  const [pastHero, setPastHero] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const visible = new Set<Element>();
    const targets = ['booking', 'site-footer']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
        setBlocked(visible.size > 0);
      },
      { threshold: 0.08 }
    );
    targets.forEach((t) => observer.observe(t));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const show = pastHero && !blocked;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 110, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 110, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 md:hidden"
        >
          <div className="flex items-center gap-2 rounded-full border border-white/12 bg-[#211E1A]/95 p-1.5 pl-5 shadow-[0_18px_44px_rgba(12,11,10,0.38)] backdrop-blur-xl">
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate font-display text-[14px] font-semibold text-white">
                Ready for your escape?
              </p>
              <p className="truncate text-[11px] text-white/55">Book direct on WhatsApp</p>
            </div>
            <a
              href={WHATSAPP_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#E5C294]"
            >
              <MessageCircle className="h-[18px] w-[18px]" />
            </a>
            <button
              type="button"
              onClick={onBook}
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-[#FAF8F4] px-5 text-sm font-semibold text-[#1C1B19] active:scale-[0.97]"
            >
              <Calendar className="h-4 w-4 text-[#9A7044]" />
              Book
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
