import { lazy, Suspense, useEffect, useState } from 'react';
import type { PerfTier } from '../motion/getTier';

const DraggableMotion = lazy(() =>
  import('../motion/DraggableMotion').then((m) => ({ default: m.DraggableMotion })),
);

/** Deterministic stable rotation in [-6, 6] degrees derived from index */
export function stableRotation(index: number): number {
  const table = [-5.5, 4.2, -3.1, 5.8, -4.6, 2.4, -2.0, 4.9, -5.2, 3.6, -1.8, 5.1];
  return table[Math.abs(index) % table.length];
}

interface DieCutStickerProps {
  symbol: string;
  size?: number;
  index?: number;
  className?: string;
  draggable?: boolean;
  tier?: PerfTier;
  isHero?: boolean;
  peel?: boolean;
}

/**
 * Die-cut sticker using shared <use href="#st-..." /> symbol.
 * Decorative & aria-hidden. Lazy-loads Framer Motion inertia drag after hydration.
 */
export function DieCutSticker({
  symbol,
  size = 76,
  index = 0,
  className = '',
  draggable = true,
  tier = 'high',
  isHero = false,
  peel = true,
}: DieCutStickerProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const rot = stableRotation(index);
  const canDrag = mounted && draggable && tier !== 'static' && tier !== 'low';
  const boilClass =
    tier === 'static'
      ? ''
      : isHero
        ? 'zine-boil'
        : tier === 'low'
          ? ''
          : 'zine-boil-slow non-hero-boil';

  const body = (
    <div
      className={`inline-flex items-center justify-center rounded-2xl bg-white p-1.5 shadow-[4px_5px_0_rgba(27,18,32,0.3)] ring-1 ring-[#1B1220]/15 ${
        peel ? 'sticker-peel' : ''
      } ${boilClass}`}
      style={{ transform: `rotate(${rot}deg)` }}
    >
      <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
        <use href={`#st-${symbol}`} />
      </svg>
    </div>
  );

  if (!canDrag) {
    return (
      <div aria-hidden="true" className={`select-none ${className}`}>
        {body}
      </div>
    );
  }

  return (
    <Suspense
      fallback={
        <div aria-hidden="true" className={`select-none ${className}`}>
          {body}
        </div>
      }
    >
      <div aria-hidden="true" className={`select-none ${className}`}>
        <DraggableMotion rot={rot} className="cursor-grab active:cursor-grabbing">
          {body}
        </DraggableMotion>
      </div>
    </Suspense>
  );
}

export type TextStickerShape = 'ribbon' | 'oval' | 'plaque' | 'square' | 'outlined' | 'block3d';

interface TextStickerProps {
  word: string;
  shape?: TextStickerShape;
  bg?: string;
  fg?: string;
  index?: number;
  className?: string;
  tier?: PerfTier;
}

/**
 * R14-style typographic sticker shapes (strictly aria-hidden; words must come from me.stickerWords).
 */
export function TextSticker({
  word,
  shape = 'plaque',
  bg = '#FFE45C',
  fg = '#1B1220',
  index = 0,
  className = '',
  tier = 'high',
}: TextStickerProps) {
  const rot = stableRotation(index);
  const shapeClasses: Record<TextStickerShape, string> = {
    ribbon: 'px-4 py-1.5 font-baloo font-extrabold tracking-wide rounded-sm',
    oval: 'px-5 py-2 rounded-full font-baloo font-extrabold',
    plaque: 'px-4 py-1.5 rounded-xl font-bowlby text-sm tracking-wide',
    square: 'px-3 py-2 rounded-md font-caveat text-xl leading-none',
    outlined: 'px-4 py-1.5 rounded-lg font-baloo font-extrabold border-2 border-dashed border-[#1B1220]',
    block3d: 'px-4 py-1.5 rounded-md font-baloo font-extrabold',
  };

  return (
    <span
      aria-hidden="true"
      className={`sticker-card sticker-peel inline-block select-none text-sm ${
        tier !== 'static' && tier !== 'low' ? 'zine-boil-slow non-hero-boil' : ''
      } ${shapeClasses[shape]} ${className}`}
      style={{
        backgroundColor: bg,
        color: fg,
        transform: `rotate(${rot}deg)`,
        textShadow: shape === 'block3d' ? '2px 2px 0 #1B1220' : undefined,
      }}
    >
      {word}
    </span>
  );
}
