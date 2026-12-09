import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GUESTHOUSES, type Guesthouse } from '../data/guesthouses';
import { useParallaxMetrics } from '../hooks/useParallaxMetrics';

interface GuesthousesSectionProps {
  onSelectGuesthouse: (name: string) => void;
}

interface GuesthouseCardProps {
  guesthouse: Guesthouse;
  index: number;
  onSelect: (name: string) => void;
}

function GuesthouseCard({ guesthouse, index, onSelect }: GuesthouseCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const suppressTap = useRef(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [previousSlide, setPreviousSlide] = useState<number | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const { reducedMotion, isMobile, intensity } = useParallaxMetrics();
  const total = guesthouse.images.length;

  // Scroll-driven subtle parallax per card (inner image + staggered column depth on desktop)
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  // Alternating editorial drift on desktop columns (keep card frames stationary on single-column mobile)
  const desktopDrift = isMobile ? 0 : intensity;
  const isInnerColumn = index === 1 || index === 2;
  const cardDepthY = useTransform(
    scrollYProgress,
    [0, 1],
    isInnerColumn
      ? [28 * desktopDrift, -28 * desktopDrift]
      : [-14 * desktopDrift, 14 * desktopDrift]
  );
  const innerPhotoY = useTransform(
    scrollYProgress,
    [0, 1],
    [`${-4 * intensity}%`, `${4 * intensity}%`]
  );

  // Preload & decode all photos belonging exclusively to this guesthouse
  useEffect(() => {
    let cancelled = false;
    guesthouse.images.forEach((src) => {
      const img = new Image();
      img.src = src;
      if (!cancelled && typeof img.decode === 'function') {
        img.decode().catch(() => {});
      }
    });
    return () => {
      cancelled = true;
    };
  }, [guesthouse.images]);

  const showSlide = (targetIdx: number) => {
    const nextIdx = (targetIdx + total) % total;
    if (nextIdx === activeSlide) return;
    setPreviousSlide(activeSlide);
    setActiveSlide(nextIdx);
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    const startX = touchStartX.current;
    const endX = event.changedTouches[0]?.clientX;
    touchStartX.current = null;
    if (startX === null || endX === undefined || Math.abs(endX - startX) < 45) return;
    suppressTap.current = true;
    showSlide(activeSlide + (endX < startX ? 1 : -1));
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxOpen(false);
      if (event.key === 'ArrowRight') showSlide(activeSlide + 1);
      if (event.key === 'ArrowLeft') showSlide(activeSlide - 1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeSlide, lightboxOpen]);

  return (
    <>
    <motion.article
      ref={cardRef}
      style={reducedMotion ? undefined : { y: cardDepthY }}
      initial={reducedMotion ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.78,
        delay: reducedMotion ? 0 : index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-[#1C1B19]/10 bg-[#EAE3D6] shadow-[0_22px_54px_rgba(28,27,25,0.10)] transition-shadow duration-500 hover:shadow-[0_30px_68px_rgba(28,27,25,0.17)]"
    >
      {/* Portrait 3:4 Slideshow Stage matching original photo aspect ratios */}
      <div
        className="relative aspect-[3/4] w-full overflow-hidden bg-[#D9D0C1]"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Inner parallax wrapper */}
        <motion.div
          style={reducedMotion ? undefined : { y: innerPhotoY, scale: 1.07 }}
          className="absolute inset-0 will-change-transform"
        >
          {guesthouse.images.map((src, idx) => {
            const isActive = idx === activeSlide;
            const isPrev = idx === previousSlide && !isActive;

            // Double-buffered opacity layering: previous slide stays 100% opaque at z-[5]
            // while active slide smoothly fades in at z-10, preventing any brightness dip.
            return (
              <img
                key={src}
                src={src}
                alt={`${guesthouse.name} interior & exterior view ${idx + 1}`}
                loading={idx < 2 ? 'eager' : 'lazy'}
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 ease-out will-change-[opacity,transform] ${
                  isActive
                    ? 'z-10 opacity-100 group-hover:scale-[1.04]'
                    : isPrev
                      ? 'z-[5] opacity-100'
                      : 'z-0 opacity-0'
                }`}
              />
            );
          })}
        </motion.div>

        <button
          type="button"
          onClick={() => {
            if (suppressTap.current) {
              suppressTap.current = false;
              return;
            }
            setLightboxOpen(true);
          }}
          aria-label={`Open ${guesthouse.name} photo ${activeSlide + 1} full screen`}
          className="absolute inset-0 z-[15] cursor-zoom-in"
        />

        {/* Refined high-contrast editorial gradient scrim */}
        <div
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(to top, rgba(16,14,12,0.95) 0%, rgba(16,14,12,0.74) 34%, rgba(16,14,12,0.20) 64%, rgba(16,14,12,0.26) 100%)',
          }}
          className="pointer-events-none absolute inset-0 z-20"
        />

        {/* Top badges: Stay number & photo index */}
        <div className="absolute inset-x-4 top-4 z-30 flex items-center justify-between">
          <span className="rounded-full border border-white/22 bg-[#161412]/42 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#FAF8F4] backdrop-blur-md">
            {guesthouse.number}
          </span>
          <span className="rounded-full border border-white/18 bg-[#161412]/38 px-2.5 py-1 text-[11px] font-medium tabular-nums text-white/90 backdrop-blur-md">
            {String(activeSlide + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>

        <div className="absolute inset-x-3 top-1/2 z-30 flex -translate-y-1/2 justify-between opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
          <button
            type="button"
            onClick={() => showSlide(activeSlide - 1)}
            aria-label={`Previous ${guesthouse.name} photo`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-[#161412]/55 text-white shadow-lg backdrop-blur-md transition hover:bg-[#161412]/80"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => showSlide(activeSlide + 1)}
            aria-label={`Next ${guesthouse.name} photo`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-[#161412]/55 text-white shadow-lg backdrop-blur-md transition hover:bg-[#161412]/80"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="pointer-events-none absolute right-4 bottom-[8.4rem] z-30 flex items-center gap-1.5 rounded-full bg-[#161412]/50 px-2.5 py-1.5 text-[10px] font-medium text-white/90 backdrop-blur-md sm:hidden">
          <Expand className="h-3 w-3" /> Tap to enlarge
        </div>

        {/* Bottom Glass Action & Title Area */}
        <div className="absolute inset-x-4 bottom-4 z-30 flex flex-col gap-3">
          {/* Independent slide indicator dots */}
          <div
            className="flex items-center gap-1.5"
            role="tablist"
            aria-label={`${guesthouse.name} slideshow controls`}
          >
            {guesthouse.images.map((_, dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                onClick={() => showSlide(dotIdx)}
                aria-label={`View photo ${dotIdx + 1} of ${guesthouse.name}`}
                aria-selected={dotIdx === activeSlide}
                className={`h-1 rounded-full transition-all duration-300 ${
                  dotIdx === activeSlide
                    ? 'w-5 bg-[#FAF8F4]'
                    : 'w-1.5 bg-white/40 hover:bg-white/75'
                }`}
              />
            ))}
          </div>

          <div>
            <h3 className="font-display text-[1.4rem] font-bold leading-tight tracking-tight text-white sm:text-[1.5rem]">
              {guesthouse.name}
            </h3>
            <p className="mt-0.5 text-xs font-medium tracking-wide text-[#E5C294]/90">
              Hrajel · Private Escape
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelect(guesthouse.name)}
            className="inline-flex min-h-[46px] w-full items-center justify-between rounded-full border border-white/24 bg-white/14 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-[#FAF8F4] hover:text-[#1C1B19] active:scale-[0.98]"
          >
            <span>Book This Stay</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </motion.article>
    {lightboxOpen && createPortal(
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-[#100E0C]/95 p-4 backdrop-blur-sm sm:p-8"
        role="dialog"
        aria-modal="true"
        aria-label={`${guesthouse.name} photo gallery`}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <button
          type="button"
          onClick={() => setLightboxOpen(false)}
          aria-label="Close photo viewer"
          className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 sm:right-7 sm:top-7"
        >
          <X className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => showSlide(activeSlide - 1)}
          aria-label="Previous photo"
          className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 sm:left-8 sm:h-12 sm:w-12"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <figure className="flex h-full max-h-[88vh] w-full max-w-5xl flex-col items-center justify-center gap-3">
          <img
            src={guesthouse.images[activeSlide]}
            alt={`${guesthouse.name} photo ${activeSlide + 1} of ${total}`}
            className="max-h-[calc(88vh-3rem)] max-w-full rounded-xl object-contain shadow-2xl"
          />
          <figcaption className="text-sm font-medium text-white/75">
            {guesthouse.name} <span className="mx-2 text-white/35">·</span>
            {activeSlide + 1} / {total}
          </figcaption>
        </figure>
        <button
          type="button"
          onClick={() => showSlide(activeSlide + 1)}
          aria-label="Next photo"
          className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 sm:right-8 sm:h-12 sm:w-12"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>,
      document.body
    )}
    </>
  );
}

export function GuesthousesSection({ onSelectGuesthouse }: GuesthousesSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { reducedMotion, intensity } = useParallaxMetrics();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });

  const headerY = useTransform(scrollYProgress, [0, 1], [24 * intensity, 0]);

  return (
    <section
      id="guesthouses"
      ref={sectionRef}
      className="relative bg-[#F6F2EA] pb-24 pt-12 sm:pb-28 sm:pt-16 lg:pb-36 lg:pt-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Editorial Section Header */}
        <motion.div
          style={reducedMotion ? undefined : { y: headerY }}
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-col justify-between gap-5 md:mb-16 md:flex-row md:items-end"
        >
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[1px] w-7 bg-[#C49A6C]" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8C8275]">
                Our Stays
              </span>
            </div>
            <h2 className="mt-3 font-display text-[2.1rem] font-bold leading-[1.06] tracking-[-0.03em] text-[#1C1B19] sm:text-4xl lg:text-5xl">
              Discover Your Perfect Stay
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#5C564E] sm:text-base">
            Four unique spaces. One peaceful destination. Find the perfect place for your
            next escape.
          </p>
        </motion.div>

        {/* Four Stationary Independent Accommodation Cards */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {GUESTHOUSES.map((guesthouse, index) => (
            <GuesthouseCard
              key={guesthouse.id}
              guesthouse={guesthouse}
              index={index}
              onSelect={onSelectGuesthouse}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
