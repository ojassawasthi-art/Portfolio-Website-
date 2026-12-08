import { useEffect } from 'react';
import type { PerfTier } from './getTier';

interface LenisLike {
  scrollTo: (target: string | number, opts?: { duration?: number }) => void;
  on: (event: string, cb: () => void) => void;
  raf: (time: number) => void;
  destroy: () => void;
}

let lenisInstance: LenisLike | null = null;

export function scrollToTarget(target: string | number) {
  if (typeof window === 'undefined') return;
  if (lenisInstance) {
    lenisInstance.scrollTo(target, { duration: 1.05 });
    return;
  }
  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' });
    return;
  }
  const el = document.querySelector(target);
  el?.scrollIntoView({ behavior: 'smooth' });
}

/**
 * Dynamically loads Lenis + GSAP ScrollTrigger after hydration so initial JS stays <= 110 KB gz.
 * Skipped on 'static' (prefers-reduced-motion) tier.
 */
export function useLenisScroll(tier: PerfTier) {
  useEffect(() => {
    if (typeof window === 'undefined' || tier === 'static') return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('lenis')])
      .then(([gsapMod, stMod, lenisMod]) => {
        if (cancelled) return;
        const gsap = gsapMod.default;
        const ScrollTrigger = stMod.ScrollTrigger;
        const Lenis = lenisMod.default;

        gsap.registerPlugin(ScrollTrigger);

        const lenis = new Lenis({
          duration: 1.05,
          smoothWheel: true,
          touchMultiplier: 1.2,
        });
        lenisInstance = lenis;

        lenis.on('scroll', ScrollTrigger.update);

        const tick = (time: number) => {
          lenis.raf(time * 1000);
        };

        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        cleanup = () => {
          gsap.ticker.remove(tick);
          lenis.destroy();
          lenisInstance = null;
        };
      })
      .catch(() => {
        // Fallback to native smooth scrolling
      });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [tier]);
}
