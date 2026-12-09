import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { MOOD_VIDEO_URL } from '../data/guesthouses';
import { useParallaxMetrics } from '../hooks/useParallaxMetrics';

export function MoodSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const userPausedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const { reducedMotion, intensity } = useParallaxMetrics();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Coordinated multi-layer scroll parallax between copy & cinema canvas
  const copyY = useTransform(scrollYProgress, [0, 1], [38 * intensity, -38 * intensity]);
  const videoY = useTransform(scrollYProgress, [0, 1], [54 * intensity, -46 * intensity]);
  const videoScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [1 - 0.03 * intensity, 1, 1 - 0.02 * intensity]
  );

  // Request sound when the film enters view. Browsers that block audible autoplay
  // fall back to muted playback so the film still starts without interrupting the page.
  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const vid = videoRef.current;
        if (!vid) return;
        if (entry.isIntersecting) {
          if (!userPausedRef.current) {
            vid.muted = false;
            vid.play().then(() => setIsPlaying(true)).catch(() => {
              vid.muted = true;
              setIsMuted(true);
              vid.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
            });
          }
        } else if (!vid.paused) {
          vid.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      userPausedRef.current = false;
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      userPausedRef.current = true;
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !isMuted;
    video.muted = nextMuted;
    if (!nextMuted) {
      video.volume = 1;
      if (video.paused) {
        userPausedRef.current = false;
        video
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
    }
    setIsMuted(nextMuted);
  };

  return (
    <section
      id="mood"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F6F2EA] py-20 sm:py-28 lg:py-36"
    >
      {/* Subtle architectural warm ambient tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#EDE6DA]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-[#DFD3C0]/45 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Typography */}
          <motion.div
            style={reducedMotion ? undefined : { y: copyY }}
            className="text-center lg:col-span-6 lg:text-left"
          >
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[1px] w-7 bg-[#C49A6C]" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8C8275]">
                  The Atmosphere
                </span>
              </div>

              <h2 className="mt-4 font-display text-[2.15rem] font-bold leading-[1.06] tracking-[-0.03em] text-[#1C1B19] sm:text-5xl lg:text-[3.45rem]">
                Feel the Moment.
                <span className="mt-1 block font-serif text-[1.1em] font-medium italic tracking-[-0.015em] text-[#6B655D]">
                  Embrace the Escape.
                </span>
              </h2>

              <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-[#5C564E] sm:text-[1.075rem] lg:mx-0">
                Slow down, breathe deeply, and experience the beauty of getting away from
                it all.
              </p>
            </motion.div>

          </motion.div>

          {/* Right Native-Proportion Vertical Cinema Showcase (zero cropping) */}
          <motion.div
            style={
              reducedMotion
                ? undefined
                : { y: videoY, scale: videoScale }
            }
            className="lg:col-span-6"
          >
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto w-full max-w-[310px] sm:max-w-[350px] lg:max-w-[385px]"
            >
              {/* Gallery Matte Frame */}
              <div className="relative rounded-[2.25rem] border border-[#1C1B19]/10 bg-gradient-to-b from-[#FAF8F4] to-[#E9E0D1] p-2.5 shadow-[0_32px_80px_rgba(24,20,16,0.16)] sm:p-3">
                <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[1.75rem] bg-[#12100E]">
                  <video
                    ref={videoRef}
                    src={MOOD_VIDEO_URL}
                    muted={isMuted}
                    loop
                    playsInline
                    preload="metadata"
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onClick={togglePlay}
                    className="h-full w-full cursor-pointer object-contain"
                    aria-label="Hrajel Guesthouses mood video"
                  />

                  {/* Top subtle editorial badge */}
                  <div className="pointer-events-none absolute left-3.5 top-3.5 flex items-center gap-2 rounded-full border border-white/18 bg-[#141210]/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/90 backdrop-blur-md">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isPlaying ? 'bg-[#E5C294]' : 'bg-white/45'
                      }`}
                    />
                    <span>Hrajel Film</span>
                  </div>

                  {/* Subtle bottom scrim & quick controls right on the cinema frame */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#12100E]/80 via-[#12100E]/25 to-transparent"
                  />

                  <div className="absolute inset-x-3.5 bottom-3.5 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={isPlaying ? 'Pause video' : 'Play video'}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#141210]/55 text-white backdrop-blur-md transition-colors hover:bg-[#141210]/80"
                    >
                      {isPlaying ? (
                        <Pause className="h-3.5 w-3.5 fill-current" />
                      ) : (
                        <Play className="h-3.5 w-3.5 fill-current" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={toggleSound}
                      aria-label={isMuted ? 'Enable video sound' : 'Mute video sound'}
                      className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/25 bg-[#141210]/60 px-3.5 text-[11px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-[#141210]/85"
                    >
                      {isMuted ? (
                        <>
                          <VolumeX className="h-3.5 w-3.5 text-[#E5C294]" />
                          <span>Sound Off</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="h-3.5 w-3.5 text-[#E5C294]" />
                          <span>Sound On</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
