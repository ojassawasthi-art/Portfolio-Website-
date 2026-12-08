export type PerfTier = 'static' | 'low' | 'mid' | 'high';

interface NavigatorPerf extends Navigator {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
  };
}

/**
 * Computes the animation/sticker performance tier (client-safe, SSR-safe).
 */
export function getTier(): PerfTier {
  if (typeof window === 'undefined') return 'high';

  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'static';
    }
  } catch {
    // ignore
  }

  const nav = navigator as NavigatorPerf;
  const saveData = Boolean(nav.connection?.saveData);
  const lowMem = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2;
  const lowCpu = typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 4;

  if (saveData || lowMem || lowCpu) {
    return 'low';
  }

  try {
    if (window.matchMedia('(pointer: coarse)').matches) {
      return 'mid';
    }
  } catch {
    // ignore
  }

  return 'high';
}

export function getStickerCap(tier: PerfTier, area: 'hero' | 'section'): number {
  if (area === 'hero') {
    if (tier === 'high') return 30;
    if (tier === 'mid') return 16;
    return 10;
  }
  if (tier === 'high') return 20;
  if (tier === 'mid') return 12;
  return 8;
}
