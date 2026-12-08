import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../data/guesthouses';
import { useParallaxMetrics } from '../hooks/useParallaxMetrics';

const PREVIEW_FRAMES = [
  { src: '/media/gh1/photo-3.jpeg', alt: 'Guest House 1 stone fireplace living lounge' },
  { src: '/media/gh2/photo-3.jpeg', alt: 'Guest House 2 sunlit balcony view of Hrajel hills' },
  { src: '/media/sgh1/photo-8.jpeg', alt: 'Special Guest House 1 morning coffee terrace' },
  { src: '/media/sgh2/photo-5.jpeg', alt: 'Special Guest House 2 twilight stone balcony' },
];

export function InstagramSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { reducedMotion, isMobile, intensity } = useParallaxMetrics();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const stripOffsetEven = useTransform(
    scrollYProgress,
    [0, 1],
    isMobile ? [0, 0] : [18 * intensity, -18 * intensity]
  );
  const stripOffsetOdd = useTransform(
    scrollYProgress,
    [0, 1],
    isMobile ? [0, 0] : [-12 * intensity, 12 * intensity]
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F6F2EA] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.22 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-[2rem] border border-[#1C1B19]/10 bg-[#FAF8F4] p-7 shadow-[0_24px_64px_rgba(28,27,25,0.06)] sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Copy & Follow CTA */}
            <div className="lg:col-span-5">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1C1B19] text-[#FAF8F4]">
                <Instagram className="h-5 w-5" strokeWidth={1.85} />
              </div>

              <h2 className="mt-6 font-display text-3xl font-bold tracking-[-0.03em] text-[#1C1B19] sm:text-4xl">
                Follow the Escape
              </h2>

              <p className="mt-3.5 text-sm leading-relaxed text-[#5C564E] sm:text-base">
                Discover more moments, beautiful spaces, and experiences at Hrajel
                Guesthouses.
              </p>

              <p className="mt-4 font-display text-sm font-semibold tracking-wide text-[#8C8275]">
                {INSTAGRAM_HANDLE}
              </p>

              <div className="mt-7">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#1C1B19] px-7 py-3.5 text-sm font-semibold text-[#FAF8F4] shadow-[0_12px_28px_rgba(28,27,25,0.18)] transition-all duration-300 hover:scale-[1.02] hover:bg-[#2A2825] active:scale-[0.98]"
                >
                  <Instagram className="h-4 w-4 text-[#E5C294]" />
                  <span>Follow Us</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>

            {/* Curated Four-Photo Gallery Strip */}
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:col-span-7">
              {PREVIEW_FRAMES.map((item, idx) => (
                <motion.a
                  key={item.src}
                  style={
                    reducedMotion
                      ? undefined
                      : { y: idx % 2 === 0 ? stripOffsetEven : stripOffsetOdd }
                  }
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit @hrajel.guesthouse on Instagram"
                  className="group relative overflow-hidden rounded-2xl bg-[#EAE3D6] shadow-[0_12px_28px_rgba(28,27,25,0.08)]"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[3/4] h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-[#141210]/0 transition-colors duration-300 group-hover:bg-[#141210]/18" />
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
