import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Calendar, ChevronDown, Home } from 'lucide-react';
import { GUESTHOUSES, HERO_IMAGE_URL } from '../data/guesthouses';
import { useParallaxMetrics } from '../hooks/useParallaxMetrics';
import { getNextDayIsoDate, getTodayIsoDate } from '../utils/whatsapp';

interface HeroProps {
  selectedGuesthouse: string;
  onSelectGuesthouse: (name: string) => void;
  checkIn: string;
  checkOut: string;
  onCheckInChange: (date: string) => void;
  onCheckOutChange: (date: string) => void;
  onExplore: () => void;
  onBookStay: () => void;
}

export function Hero({
  selectedGuesthouse,
  onSelectGuesthouse,
  checkIn,
  checkOut,
  onCheckInChange,
  onCheckOutChange,
  onExplore,
  onBookStay,
}: HeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const [dockHint, setDockHint] = useState('');
  const { reducedMotion, intensity } = useParallaxMetrics();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Multi-plane scroll parallax (scaled smoothly via intensity, zero on reducedMotion)
  const desktopBgY = useTransform(scrollYProgress, [0, 1], ['0%', `${18 * intensity}%`]);
  const desktopBgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.02 + 0.08 * intensity]);
  const desktopCopyY = useTransform(scrollYProgress, [0, 1], [0, -54 * intensity]);
  const desktopCopyOpacity = useTransform(scrollYProgress, [0, 0.72], [1, reducedMotion ? 1 : 0.12]);
  const mobilePhotoY = useTransform(scrollYProgress, [0, 1], ['0%', `${30 * intensity}%`]);
  const mobilePhotoScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.04 + 0.1 * intensity]);
  const mobileCopyY = useTransform(scrollYProgress, [0, 1], [0, -60 * intensity]);
  const mobileCopyOpacity = useTransform(scrollYProgress, [0, 0.6], [1, reducedMotion ? 1 : 0]);

  const today = getTodayIsoDate();
  const minCheckOut = checkIn ? getNextDayIsoDate(checkIn) : getNextDayIsoDate(today);

  const entrance = (delay: number) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
        };

  const handleDockBook = () => {
    if (!checkIn || !checkOut || checkOut <= checkIn) {
      setDockHint('Select dates in our booking desk below to inquire.');
      window.setTimeout(() => setDockHint(''), 3200);
    }
    onBookStay();
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative w-full overflow-hidden bg-[#F6F2EA] text-[#1C1B19] md:bg-[#161412] md:text-white"
    >
      {/* =========================================================
          MOBILE HERO — Dedicated art-directed architectural frame
          Preserves the full stone building silhouette without squeezing
         ========================================================= */}
      <div className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[#161412] text-white md:hidden">
        {/* Full-bleed parallax photo */}
        <motion.div
          style={reducedMotion ? undefined : { y: mobilePhotoY, scale: mobilePhotoScale }}
          initial={reducedMotion ? false : { opacity: 0.6 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          <img
            src={HERO_IMAGE_URL}
            alt="Hrajel Guesthouses modern stone facade at golden hour"
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover object-[46%_center]"
          />
        </motion.div>

        {/* Legibility scrims */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#12100E]/70 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12100E] via-[#12100E]/70 via-45% to-transparent"
        />

        <motion.div
          style={reducedMotion ? undefined : { y: mobileCopyY, opacity: mobileCopyOpacity }}
          className="relative z-10 px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-28"
        >
          <motion.div
            {...entrance(0.08)}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#161412]/40 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#E5C294]" />
            <span>Hrajel · Lebanon</span>
          </motion.div>

          <motion.h1
            {...entrance(0.16)}
            className="mt-4 font-display text-[2.6rem] font-bold leading-[1] tracking-[-0.035em] text-white min-[390px]:text-[2.85rem] min-[430px]:text-[3.1rem]"
          >
            Find Your
            <br />
            <span className="font-serif text-[1.08em] font-medium italic tracking-[-0.01em] text-[#F1DCC0]">
              Quiet Escape
            </span>
          </motion.h1>

          <motion.p
            {...entrance(0.24)}
            className="mt-4 max-w-md text-[15px] leading-[1.6] text-white/80"
          >
            Four boutique guesthouses in the heart of Hrajel — comfort, privacy and
            mountain air.
          </motion.p>

          <motion.div {...entrance(0.32)} className="mt-7 grid grid-cols-1 gap-3">
            <button
              type="button"
              onClick={onBookStay}
              className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full bg-[#FAF8F4] px-6 py-3.5 text-[15px] font-semibold text-[#1C1B19] shadow-[0_14px_34px_rgba(0,0,0,0.35)] transition-transform duration-200 active:scale-[0.98]"
            >
              <Calendar className="h-4 w-4 text-[#9A7044]" />
              <span>Check Availability</span>
            </button>

            <button
              type="button"
              onClick={onExplore}
              className="group inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-[15px] font-semibold text-white backdrop-blur-md transition-transform duration-200 active:scale-[0.98]"
            >
              <span>Explore the Stays</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>

          <motion.div
            {...entrance(0.42)}
            className="mt-6 flex items-center justify-center gap-2.5 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.12em] text-white/60 min-[390px]:gap-3"
          >
            <span>4 Stays</span>
            <span className="h-1 w-1 rounded-full bg-[#E5C294]/70" />
            <span>Mountain Views</span>
            <span className="h-1 w-1 rounded-full bg-[#E5C294]/70" />
            <span>Direct Booking</span>
          </motion.div>
        </motion.div>
      </div>

      {/* =========================================================
          DESKTOP HERO — Full-bleed Wilder-inspired editorial cinema
         ========================================================= */}
      <div className="relative hidden min-h-[100svh] flex-col justify-between pb-10 pt-32 md:flex lg:pb-12 lg:pt-36">
        {/* Parallax Architectural Background */}
        <motion.div
          style={reducedMotion ? undefined : { y: desktopBgY, scale: desktopBgScale }}
          initial={reducedMotion ? false : { scale: 1.07, opacity: 0.88 }}
          animate={{ scale: 1.02, opacity: 1 }}
          transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          <img
            src={HERO_IMAGE_URL}
            alt="Hrajel Guesthouses modern golden-hour stone apartments surrounded by mountains"
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover object-[56%_42%]"
          />
        </motion.div>

        {/* Directional luxury scrim keeping right-side sunlit facade crisp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#12100E]/92 via-[#12100E]/68 to-[#12100E]/12"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#12100E]/62 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#12100E]/86 via-[#12100E]/35 to-transparent"
        />

        {/* Editorial Headline & Copy Layer */}
        <motion.div
          style={
            reducedMotion
              ? undefined
              : { y: desktopCopyY, opacity: desktopCopyOpacity }
          }
          className="relative z-10 mx-auto my-auto w-full max-w-7xl px-8 lg:px-10"
        >
          <div className="max-w-xl lg:max-w-2xl">
            <motion.div
              {...entrance(0.1)}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#161412]/35 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FAF8F4]/90 backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#E5C294]" />
              <span>Hrajel · Lebanon</span>
            </motion.div>

            <motion.h1
              {...entrance(0.2)}
              className="font-display text-6xl font-bold leading-[0.98] tracking-[-0.038em] text-white lg:text-[4.65rem] xl:text-[5.1rem]"
            >
              Find Your
              <br />
              Quiet Escape
            </motion.h1>

            <motion.p
              {...entrance(0.32)}
              className="mt-6 max-w-lg text-base leading-relaxed text-[#FAF8F4]/92 drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] lg:text-[1.125rem]"
            >
              Discover peaceful stays in the heart of Hrajel. Experience comfort, privacy,
              and unforgettable moments surrounded by nature.
            </motion.p>

            <motion.div
              {...entrance(0.42)}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={onExplore}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#FAF8F4] px-7 py-3.5 text-sm font-semibold text-[#1C1B19] shadow-[0_14px_34px_rgba(0,0,0,0.28)] transition-all duration-300 hover:scale-[1.02] hover:bg-[#EDE6DA] active:scale-[0.98]"
              >
                <span>Explore Guesthouses</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onBookStay}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/28 bg-white/12 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:scale-[1.02] hover:bg-white/22 active:scale-[0.98]"
              >
                <Calendar className="h-4 w-4 text-[#E5C294]" />
                <span>Book Your Stay</span>
              </button>
            </motion.div>
          </div>
        </motion.div>

        {/* Wilder-Inspired Floating Frosted Quick-Inquiry Dock */}
        <motion.div
          {...entrance(0.52)}
          className="relative z-10 mx-auto mt-10 hidden w-full max-w-4xl px-8 lg:block"
        >
          <div className="flex items-center justify-between gap-2 rounded-full border border-white/18 bg-[#1B1815]/55 p-2 pl-6 shadow-[0_24px_60px_rgba(0,0,0,0.36)] backdrop-blur-xl">
            {/* Guesthouse Selector */}
            <label className="group flex min-w-0 flex-1 cursor-pointer items-center gap-3 pr-3">
              <Home className="h-4 w-4 shrink-0 text-[#E5C294]" />
              <div className="min-w-0 flex-1">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-white/60">
                  Stay
                </span>
                <div className="relative flex items-center">
                  <select
                    aria-label="Select guesthouse from quick dock"
                    value={selectedGuesthouse}
                    onChange={(e) => onSelectGuesthouse(e.target.value)}
                    className="w-full appearance-none bg-transparent pr-5 font-display text-sm font-semibold text-white focus:outline-none [&>option]:bg-[#1E1C19] [&>option]:text-white"
                  >
                    {GUESTHOUSES.map((gh) => (
                      <option key={gh.id} value={gh.name}>
                        {gh.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-0 h-3.5 w-3.5 text-white/60" />
                </div>
              </div>
            </label>

            <span className="h-8 w-px bg-white/15" aria-hidden="true" />

            {/* Check-in */}
            <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 px-3">
              <Calendar className="h-4 w-4 shrink-0 text-[#E5C294]" />
              <div className="min-w-0 flex-1">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-white/60">
                  Check-in
                </span>
                <input
                  type="date"
                  aria-label="Quick check-in date"
                  value={checkIn}
                  min={today}
                  onChange={(e) => onCheckInChange(e.target.value)}
                  className="date-input-dark w-full bg-transparent font-display text-sm font-medium text-white focus:outline-none"
                />
              </div>
            </label>

            <span className="h-8 w-px bg-white/15" aria-hidden="true" />

            {/* Check-out */}
            <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 px-3">
              <Calendar className="h-4 w-4 shrink-0 text-[#E5C294]" />
              <div className="min-w-0 flex-1">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-white/60">
                  Check-out
                </span>
                <input
                  type="date"
                  aria-label="Quick check-out date"
                  value={checkOut}
                  min={minCheckOut}
                  onChange={(e) => onCheckOutChange(e.target.value)}
                  className="date-input-dark w-full bg-transparent font-display text-sm font-medium text-white focus:outline-none"
                />
              </div>
            </label>

            <button
              type="button"
              onClick={handleDockBook}
              className="shrink-0 rounded-full bg-[#FAF8F4] px-6 py-3 text-sm font-semibold text-[#1C1B19] shadow-[0_8px_22px_rgba(0,0,0,0.22)] transition-all duration-300 hover:bg-[#EDE6DA] active:scale-[0.98]"
            >
              Book Stay
            </button>
          </div>

          {dockHint && (
            <p className="mt-2.5 text-center text-xs font-medium text-[#E5C294]">
              {dockHint}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
