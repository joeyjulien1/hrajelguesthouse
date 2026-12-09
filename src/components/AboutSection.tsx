import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Instagram, MessageCircle } from 'lucide-react';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_BASE_URL,
  WHATSAPP_NUMBER_DISPLAY,
} from '../data/guesthouses';
import { useParallaxMetrics } from '../hooks/useParallaxMetrics';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { reducedMotion, intensity } = useParallaxMetrics();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Layered multi-speed scroll parallax across split editorial columns
  const primaryPhotoY = useTransform(
    scrollYProgress,
    [0, 1],
    [44 * intensity, -44 * intensity]
  );
  const secondaryPhotoY = useTransform(
    scrollYProgress,
    [0, 1],
    [76 * intensity, -68 * intensity]
  );
  const copyY = useTransform(scrollYProgress, [0, 1], [24 * intensity, -24 * intensity]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F6F2EA] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Layered Photography */}
          <div className="relative lg:col-span-6">
            <div className="grid grid-cols-12 items-end gap-4 sm:gap-5">
              <motion.div
                style={reducedMotion ? undefined : { y: primaryPhotoY }}
                initial={reducedMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="col-span-8 overflow-hidden rounded-[1.85rem] border border-[#1C1B19]/8 bg-[#EAE3D6] shadow-[0_24px_56px_rgba(28,27,25,0.12)] sm:rounded-[2.25rem]"
              >
                <img
                  src="/media/sgh1/photo-8.jpeg"
                  alt="Guests enjoying morning coffee and breakfast on a sunlit balcony overlooking Hrajel pine hills"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[3/4] h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </motion.div>

              <motion.div
                style={reducedMotion ? undefined : { y: secondaryPhotoY }}
                initial={reducedMotion ? false : { opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="col-span-4 mb-4 overflow-hidden rounded-2xl border border-[#1C1B19]/8 bg-[#EAE3D6] shadow-[0_18px_42px_rgba(28,27,25,0.13)] sm:mb-8 sm:rounded-3xl"
              >
                <img
                  src="/media/sgh2/photo-5.jpeg"
                  alt="Golden stone balcony overlooking Hrajel hills at dusk"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[3/4] h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </motion.div>
            </div>
          </div>

          {/* Editorial Copy Column */}
          <motion.div
            style={reducedMotion ? undefined : { y: copyY }}
            initial={reducedMotion ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[1px] w-7 bg-[#C49A6C]" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8C8275]">
                Our Philosophy
              </span>
            </div>

            <h2 className="mt-4 font-display text-[2.15rem] font-bold leading-[1.06] tracking-[-0.03em] text-[#1C1B19] sm:text-4xl lg:text-5xl">
              A Place to{' '}
              <span className="font-serif text-[1.1em] font-medium italic text-[#6B655D]">
                Slow Down
              </span>
            </h2>

            <p className="mt-6 text-base leading-[1.75] text-[#4E4942] sm:text-[1.1rem]">
              Escape the everyday and discover a peaceful retreat in Hrajel. Our
              guesthouses offer a welcoming atmosphere where comfort, privacy, and
              beautiful surroundings come together to create a memorable stay.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={WHATSAPP_BASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-[#1C1B19]/12 bg-[#FAF8F4]/80 px-4 py-2.5 text-sm font-semibold text-[#1C1B19] transition-colors hover:border-[#C49A6C]/55 hover:bg-white"
                aria-label={`Contact Hrajel Guesthouses on WhatsApp at ${WHATSAPP_NUMBER_DISPLAY}`}
              >
                <MessageCircle className="h-4 w-4 text-[#71856C]" />
                <span>WhatsApp</span>
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-[#1C1B19]/12 bg-[#FAF8F4]/80 px-4 py-2.5 text-sm font-semibold text-[#1C1B19] transition-colors hover:border-[#C49A6C]/55 hover:bg-white"
                aria-label={`Follow ${INSTAGRAM_HANDLE} on Instagram`}
              >
                <Instagram className="h-4 w-4 text-[#8C6F52]" />
                <span>Instagram</span>
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#1C1B19]/12 pt-8">
              <div>
                <span className="block font-display text-lg font-bold tracking-tight text-[#1C1B19] sm:text-xl">
                  Comfort
                </span>
                <span className="mt-1 block text-xs text-[#6B655D] sm:text-sm">
                  Welcoming spaces
                </span>
              </div>
              <div>
                <span className="block font-display text-lg font-bold tracking-tight text-[#1C1B19] sm:text-xl">
                  Privacy
                </span>
                <span className="mt-1 block text-xs text-[#6B655D] sm:text-sm">
                  Peaceful retreat
                </span>
              </div>
              <div>
                <span className="block font-display text-lg font-bold tracking-tight text-[#1C1B19] sm:text-xl">
                  Nature
                </span>
                <span className="mt-1 block text-xs text-[#6B655D] sm:text-sm">
                  Hrajel surroundings
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
