import { useEffect, useState } from 'react';
import { me } from '../content/me';
import type { PerfTier } from '../motion/getTier';

interface BurstItem {
  id: number;
  x: number;
  y: number;
  symbol: string;
  word: string;
}

interface ChaiDrop {
  id: number;
  leftPct: number;
  duration: number;
  delay: number;
  rot: number;
}

interface PetalDrop {
  id: number;
  leftPct: number;
  duration: number;
  color: string;
}

const BURST_SYMBOLS = ['sparkler', 'marigold', 'lotus', 'kite', 'chai-glass', 'jalebi', 'parrot', 'pow-star'];

/**
 * Global interactive zine layer (Section 8):
 * - Desktop doodle hand cursor with trailing dot (high tier, fine pointer only)
 * - Tapping empty space spawns a small sticker burst (max 12 alive)
 * - Pressing 'C' triggers chai rain (max 20 glasses)
 * - Custom event 'nukkad:petals' triggers marigold petal burst (from Hindi name long-press)
 * - Custom event 'nukkad:toast' renders an accessible polite status toast ('Copied!', 'Shh!')
 */
export function GlobalEffects({ tier }: { tier: PerfTier }) {
  const [cursor, setCursor] = useState<{ x: number; y: number; visible: boolean }>({
    x: -100,
    y: -100,
    visible: false,
  });
  const [trail, setTrail] = useState<{ x: number; y: number }>({ x: -100, y: -100 });
  const [bursts, setBursts] = useState<BurstItem[]>([]);
  const [chaiRain, setChaiRain] = useState<ChaiDrop[]>([]);
  const [petals, setPetals] = useState<PetalDrop[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  // Toast listener (works on all tiers including static)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let timer = 0;
    const onToast = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (!detail) return;
      setToast(detail);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setToast(null), 2200);
    };
    window.addEventListener('nukkad:toast', onToast);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('nukkad:toast', onToast);
    };
  }, []);

  // Desktop doodle hand cursor (high tier + fine pointer only)
  useEffect(() => {
    if (typeof window === 'undefined' || tier !== 'high') return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (!fine) return;

    document.documentElement.classList.add('has-doodle-cursor');
    let trailTimer = 0;

    const onMove = (e: PointerEvent) => {
      setCursor({ x: e.clientX, y: e.clientY, visible: true });
      window.clearTimeout(trailTimer);
      trailTimer = window.setTimeout(() => {
        setTrail({ x: e.clientX, y: e.clientY });
      }, 45);
    };
    const onLeave = () => setCursor((c) => ({ ...c, visible: false }));

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      document.documentElement.classList.remove('has-doodle-cursor');
      window.clearTimeout(trailTimer);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [tier]);

  // Tap empty space -> sticker burst (max 12 alive) + 'C' key -> chai rain (max 20) + marigold petals
  useEffect(() => {
    if (typeof window === 'undefined' || tier === 'static') return;

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('a, button, input, textarea, [role="dialog"]')) return;

      const id = Date.now() + Math.random();
      const symbol = BURST_SYMBOLS[Math.floor(Math.random() * BURST_SYMBOLS.length)];
      const word = me.stickerWords[Math.floor(Math.random() * me.stickerWords.length)];

      setBursts((prev) => [...prev.slice(-11), { id, x: e.clientX, y: e.clientY, symbol, word }]);
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 900);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key.toLowerCase() === 'c') {
        const now = Date.now();
        const batch: ChaiDrop[] = Array.from({ length: 10 }).map((_, idx) => ({
          id: now + idx,
          leftPct: 6 + ((idx * 9 + Math.random() * 6) % 88),
          duration: 1.5 + (idx % 4) * 0.25,
          delay: (idx % 5) * 0.08,
          rot: (idx % 2 === 0 ? 1 : -1) * (10 + (idx % 12)),
        }));
        setChaiRain((prev) => [...prev.slice(-10), ...batch].slice(-20));
        window.setTimeout(() => {
          setChaiRain((prev) => prev.filter((d) => d.id < now || d.id >= now + 10));
        }, 2400);
      }
    };

    const onPetals = () => {
      const now = Date.now();
      const colors = ['#FF8A00', '#FFC800', '#FFE45C', '#E8401C'];
      const batch: PetalDrop[] = Array.from({ length: 16 }).map((_, idx) => ({
        id: now + idx,
        leftPct: 5 + idx * 5.8,
        duration: 1.4 + (idx % 3) * 0.3,
        color: colors[idx % colors.length],
      }));
      setPetals(batch);
      window.setTimeout(() => setPetals([]), 2200);
    };

    window.addEventListener('click', onClick);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('nukkad:petals', onPetals);
    return () => {
      window.removeEventListener('click', onClick);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('nukkad:petals', onPetals);
    };
  }, [tier]);

  return (
    <>
      {/* Accessible toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border-[3px] border-[#1B1220] bg-[#FFE45C] px-5 py-2 font-baloo text-base font-extrabold text-[#1B1220] shadow-[4px_4px_0_#1B1220]"
        >
          {toast}
        </div>
      )}

      {/* Empty-space sticker bursts */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
        {bursts.map((b) => (
          <div
            key={b.id}
            className="pow-burst absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: b.x, top: b.y }}
          >
            <div className="flex flex-col items-center">
              <svg width="46" height="46" viewBox="0 0 100 100">
                <use href={`#st-${b.symbol}`} />
              </svg>
              <span className="rounded bg-[#FFE45C] px-1.5 py-0.5 font-caveat text-sm text-[#1B1220] ring-1 ring-[#1B1220]">
                {b.word}
              </span>
            </div>
          </div>
        ))}

        {/* Chai rain ('C' key Easter egg, max 20) */}
        {chaiRain.map((drop) => (
          <div
            key={drop.id}
            className="absolute -top-16 transition-transform"
            style={{
              left: `${drop.leftPct}%`,
              animation: `chai-fall ${drop.duration}s cubic-bezier(0.2, 0.7, 0.4, 1) ${drop.delay}s forwards`,
            }}
          >
            <svg
              width="48"
              height="48"
              viewBox="0 0 100 100"
              style={{ transform: `rotate(${drop.rot}deg)` }}
            >
              <use href="#st-chai-glass" />
            </svg>
          </div>
        ))}

        {/* Marigold petals (long-press Hindi name Easter egg) */}
        {petals.map((p) => (
          <div
            key={p.id}
            className="absolute -top-10"
            style={{
              left: `${p.leftPct}%`,
              animation: `chai-fall ${p.duration}s ease-in forwards`,
            }}
          >
            <svg width="28" height="28" viewBox="0 0 100 100">
              <use href="#st-marigold" />
            </svg>
          </div>
        ))}
      </div>

      {/* Desktop doodle hand cursor + trailing dot */}
      {tier === 'high' && cursor.visible && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50">
          <div
            className="fixed h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#1B1220] bg-[#FFE45C] transition-transform duration-100"
            style={{ transform: `translate3d(${trail.x + 14}px, ${trail.y + 18}px, 0)` }}
          />
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            className="fixed left-0 top-0"
            style={{ transform: `translate3d(${cursor.x - 4}px, ${cursor.y - 2}px, 0)` }}
          >
            <path
              d="M6 4 L14 26 L18 18 L27 16 Z"
              fill="#FF2E93"
              stroke="#1B1220"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    </>
  );
}

export function emitToast(message: string) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('nukkad:toast', { detail: message }));
}

export function emitMarigoldPetals() {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('nukkad:petals'));
}
