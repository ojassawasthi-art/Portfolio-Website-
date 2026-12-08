import { useEffect, useState } from 'react';

const FLAG_COLORS = [
  '#FF2E93',
  '#FFC800',
  '#00A6A6',
  '#FF8A00',
  '#52C7FF',
  '#7BE0B5',
  '#E8401C',
  '#B6FF3B',
  '#9B6BFF',
  '#FFE45C',
  '#43B02A',
  '#FF2E93',
  '#FFC800',
  '#00A6A6',
];

/**
 * Slim top bunting line whose flags light up in colour as the visitor scrolls through the zine.
 */
export function BuntingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        setProgress(pct);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const litCount = Math.max(1, Math.round(progress * FLAG_COLORS.length));

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-40 flex h-5 items-start justify-between overflow-hidden px-1"
    >
      <div className="absolute inset-x-0 top-0 h-[2px] bg-[#1B1220]" />
      {FLAG_COLORS.map((color, idx) => {
        const isLit = idx < litCount;
        return (
          <svg
            key={idx}
            width="24"
            height="18"
            viewBox="0 0 24 18"
            className="shrink-0 transition-transform duration-200"
            style={{ transform: isLit ? 'scaleY(1)' : 'scaleY(0.75)' }}
          >
            <polygon
              points="1,0 23,0 12,17"
              fill={isLit ? color : '#E9DDC3'}
              stroke="#1B1220"
              strokeWidth="1.8"
            />
          </svg>
        );
      })}
    </div>
  );
}
