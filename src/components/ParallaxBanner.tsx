import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Calendar } from 'lucide-react';
import { useParallaxMetrics } from '../hooks/useParallaxMetrics';

interface ParallaxBannerProps {
  onBook: () => void;
}

/**
 * Full-bleed photo band whose image drifts slower than the page,
 * giving a calm "window into the hills" moment between stays and booking.
 */
export function ParallaxBanner({ onBook }: ParallaxBannerProps) {
  const ref = useRef<HTMLElement | null>(null);
  const { reducedMotion, intensity } = useParallaxMetrics();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [`${-18 * intensity}%`, `${18 * intensity}%`]);
  const copyY = useTransform(scrollYProgress, [0, 1], [60 * intensity, -60 * intensity]);

  return (
    <section
      ref={ref}
      aria-label="Hrajel views"
      className="relative flex min-h-[78svh] items-center overflow-hidden bg-[#161412] text-white sm:min-h-[80vh]"
    >
      <motion.div
        style={reducedMotion ? undefined : { y: imageY }}
        className="pointer-events-none absolute inset-x-0 -inset-y-[22%] will-change-transform"
      >
        <img
          src="/media/gh2/photo-3.jpeg"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      <div aria-hidden="true" className="absolute inset-0 bg-[#12100E]/55" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(18,16,14,0)_0%,rgba(18,16,14,0.55)_100%)]"
      />

      <motion.div
        style={reducedMotion ? undefined : { y: copyY }}
        className="relative z-10 mx-auto w-full max-w-4xl px-6 text-center"
      >
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E5C294]">
            Wake up to the mountains
          </span>
          <p className="mt-5 font-serif text-[2.1rem] font-medium italic leading-[1.12] text-white sm:text-5xl lg:text-6xl">
            Coffee on the balcony, pine air, and nowhere else to be.
          </p>
          <button
            type="button"
            onClick={onBook}
            className="mt-9 inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-[#FAF8F4] px-7 py-3.5 text-sm font-semibold text-[#1C1B19] shadow-[0_14px_34px_rgba(0,0,0,0.35)] transition-all duration-300 hover:scale-[1.03] hover:bg-[#EDE6DA] active:scale-[0.98]"
          >
            <Calendar className="h-4 w-4 text-[#9A7044]" />
            <span>Reserve Your Dates</span>
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
