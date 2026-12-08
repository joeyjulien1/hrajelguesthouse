import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export interface ParallaxMetrics {
  reducedMotion: boolean;
  isMobile: boolean;
  /** Multiplier: 0 for reduced motion, 0.35 on mobile, 1 on desktop */
  intensity: number;
}

export function useParallaxMetrics(): ParallaxMetrics {
  const prefersReduced = Boolean(useReducedMotion());
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  const intensity = prefersReduced ? 0 : isMobile ? 0.35 : 1;

  return {
    reducedMotion: prefersReduced,
    isMobile,
    intensity,
  };
}
