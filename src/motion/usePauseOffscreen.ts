import { useEffect, useRef, useState } from 'react';
import type { PerfTier } from './getTier';

/**
 * Pauses CSS keyframe loops on sections when off-screen or when tab is hidden.
 */
export function usePauseOffscreen(tier: PerfTier) {
  const ref = useRef<HTMLElement | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (tier === 'static' || typeof window === 'undefined') return;
    const node = ref.current;
    if (!node) return;

    let inView = true;

    const update = () => {
      setPaused(!inView || document.hidden);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        update();
      },
      { rootMargin: '120px 0px 120px 0px' },
    );

    observer.observe(node);
    document.addEventListener('visibilitychange', update);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, [tier]);

  return { ref, paused };
}
