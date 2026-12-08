import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Ban, Moon, ShieldAlert, Sparkles } from 'lucide-react';
import { useParallaxMetrics } from '../hooks/useParallaxMetrics';

const HOUSE_RULES = [
  {
    number: '01 — Quiet Hours',
    title: 'Respect the Peace',
    description:
      'Please keep music and noise down after 12:00 AM (midnight) out of respect for the neighbors.',
    Icon: Moon,
  },
  {
    number: '02 — No Pets',
    title: 'Pet-Free Property',
    description: 'Pets are strictly not allowed on the property.',
    Icon: Ban,
  },
  {
    number: '03 — Leave It as You Found It',
    title: 'Keep It Clean',
    description:
      'Please leave the guesthouse in the same clean and tidy condition you received it in.',
    Icon: Sparkles,
  },
  {
    number: '04 — Damages & Breakages',
    title: 'Take Care of Your Stay',
    description:
      'Accidents happen. Please report any broken or damaged items immediately so they can be fixed before the next guests arrive. Guests are responsible for major damages.',
    Icon: ShieldAlert,
  },
];

export function HouseRulesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { reducedMotion, intensity } = useParallaxMetrics();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const headerY = useTransform(scrollYProgress, [0, 1], [22 * intensity, -18 * intensity]);

  return (
    <section
      id="house-rules"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#EDE6DA] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* Editorial Header */}
        <motion.div
          style={reducedMotion ? undefined : { y: headerY }}
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center gap-2.5">
            <span className="h-[1px] w-6 bg-[#C49A6C]" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8C8275]">
              Hospitality Guidelines
            </span>
            <span className="h-[1px] w-6 bg-[#C49A6C]" aria-hidden="true" />
          </div>

          <h2 className="mt-4 font-display text-[2.1rem] font-bold leading-[1.08] tracking-[-0.03em] text-[#1C1B19] sm:text-4xl lg:text-5xl">
            A Few Things to Keep in Mind
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#5C564E] sm:text-base">
            To ensure a comfortable and enjoyable experience for everyone, we kindly ask
            our guests to respect the following guidelines.
          </p>
        </motion.div>

        {/* Four Staggered Editorial Rule Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:mt-16 sm:grid-cols-2 lg:gap-6">
          {HOUSE_RULES.map(({ number, title, description, Icon }, idx) => (
            <motion.article
              key={number}
              initial={reducedMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: 0.7,
                delay: reducedMotion ? 0 : idx * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[1.85rem] border border-[#1C1B19]/8 bg-[#FAF8F4] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(28,27,25,0.08)] sm:p-9"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8C8275]">
                    {number}
                  </span>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EDE6DA] text-[#1C1B19] transition-colors duration-300 group-hover:bg-[#1C1B19] group-hover:text-[#FAF8F4]">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                  </div>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-[#1C1B19] sm:text-2xl">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-[1.7] text-[#5C564E] sm:text-[15px]">
                  {description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
