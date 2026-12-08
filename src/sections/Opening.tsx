import { useCallback, useEffect, useState } from 'react';
import { me } from '../content/me';
import { GossipCharacter } from '../art/GossipCast';
import { BulbBorder } from '../art/Patterns';
import type { PerfTier } from '../motion/getTier';

const COLLAGE_STICKERS = [
  { symbol: 'jhumkas', x: '8%', y: '14%', rot: -8 },
  { symbol: 'kite', x: '84%', y: '12%', rot: 9 },
  { symbol: 'chai-glass', x: '12%', y: '74%', rot: -6 },
  { symbol: 'jootis', x: '82%', y: '72%', rot: 7 },
  { symbol: 'tabla', x: '6%', y: '44%', rot: -5 },
  { symbol: 'autorickshaw', x: '85%', y: '42%', rot: 5 },
  { symbol: 'marigold', x: '26%', y: '10%', rot: 12 },
  { symbol: 'mango', x: '68%', y: '10%', rot: -9 },
  { symbol: 'parrot', x: '22%', y: '84%', rot: 6 },
  { symbol: 'radio', x: '70%', y: '83%', rot: -6 },
  { symbol: 'postbox', x: '46%', y: '8%', rot: 4 },
  { symbol: 'doodle-cat', x: '48%', y: '86%', rot: -5 },
];

type OpeningStage = 'ring' | 'slap' | 'blob' | 'ready' | 'welcome' | 'done';

/**
 * Section 6: 'Swagat Nahi Karoge Hamara?' Opening client overlay (~7s, once per session, skippable).
 * Never hides pre-rendered HTML from crawlers; mounts only on client after hydration.
 */
export function Opening({ tier }: { tier: PerfTier }) {
  const [visible, setVisible] = useState(false);
  const [stage, setStage] = useState<OpeningStage>('ring');
  const [progress, setProgress] = useState(12);
  const [slappedCount, setSlappedCount] = useState(0);
  const [shutterUp, setShutterUp] = useState(false);
  const [canTapSkip, setCanTapSkip] = useState(false);
  const [thump, setThump] = useState(false);

  const finishIntro = useCallback(() => {
    try {
      sessionStorage.setItem('nukkad_intro_seen', '1');
    } catch {
      // ignore
    }
    setStage('done');
    setVisible(false);
  }, []);

  const triggerWelcome = useCallback(() => {
    if (stage === 'welcome' || stage === 'done') return;
    setStage('welcome');
    window.setTimeout(() => setShutterUp(true), 220);
    window.setTimeout(finishIntro, 880);
  }, [finishIntro, stage]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      if (sessionStorage.getItem('nukkad_intro_seen') === '1') return;
    } catch {
      // ignore
    }

    setVisible(true);

    // prefers-reduced-motion: show final blob for 1.2s, then 400ms fade
    if (tier === 'static') {
      setStage('blob');
      setSlappedCount(COLLAGE_STICKERS.length);
      setProgress(100);
      const t1 = window.setTimeout(() => setShutterUp(true), 1200);
      const t2 = window.setTimeout(finishIntro, 1600);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }

    const timers: number[] = [];

    // Real loading progress driven by document readiness & fonts
    const p1 = window.setInterval(() => {
      setProgress((prev) => Math.min(96, prev + 8));
    }, 240);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => setProgress(100)).catch(() => setProgress(100));
    }

    // 1.0s: allow tap-anywhere skip + start choppy 10fps sticker slaps
    timers.push(
      window.setTimeout(() => {
        setCanTapSkip(true);
        setStage('slap');
        COLLAGE_STICKERS.forEach((_, idx) => {
          timers.push(
            window.setTimeout(() => {
              setSlappedCount(idx + 1);
              setThump(true);
              window.setTimeout(() => setThump(false), 75);
            }, idx * 115),
          );
        });
      }, 1000),
    );

    // 2.6s: lemon torn blob slaps in
    timers.push(
      window.setTimeout(() => {
        setStage('blob');
        setProgress(100);
      }, 2600),
    );

    // 4.6s: 'Swagat hai!' button bounces in
    timers.push(
      window.setTimeout(() => {
        setStage('ready');
      }, 4600),
    );

    // 7.0s: auto-welcome & shutter roll-up
    timers.push(
      window.setTimeout(() => {
        setStage((curr) => {
          if (curr === 'welcome' || curr === 'done') return curr;
          window.setTimeout(() => setShutterUp(true), 220);
          window.setTimeout(finishIntro, 880);
          return 'welcome';
        });
      }, 7000),
    );

    return () => {
      window.clearInterval(p1);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [finishIntro, tier]);

  // Keyboard skip (Enter or Escape)
  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        finishIntro();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [finishIntro, visible]);

  if (!visible || stage === 'done') return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={me.opening.buttonAriaLabel}
      onClick={() => {
        if (canTapSkip && stage !== 'ready' && stage !== 'welcome') {
          finishIntro();
        }
      }}
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#17205E] transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        tier === 'static'
          ? shutterUp
            ? 'opacity-0 transition-opacity duration-400'
            : 'opacity-100'
          : shutterUp
            ? '-translate-y-full'
            : 'translate-y-0'
      }`}
      style={{
        transform:
          tier !== 'static' && thump && !shutterUp ? 'translate3d(0, 2px, 0)' : undefined,
      }}
    >
      {/* Corrugated shop shutter edge at bottom so rolling up feels like opening a Lucknow shop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-5 border-t-4 border-[#1B1220] bg-[#FFC800]"
      />

      {/* Chasing bulb-line real loading indicator along the top edge */}
      <div aria-hidden="true" className="absolute inset-x-4 top-3 z-30">
        <div className="mb-1 h-1.5 w-full overflow-hidden rounded-full bg-[#1B1220]/50">
          <div
            className="h-full bg-[#FFE45C] transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
        <BulbBorder count={20} color="#FFE45C" altColor="#FF2E93" />
      </div>

      {/* Marigold garland unrolling on welcome */}
      {stage === 'welcome' && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-9 z-30 flex justify-around px-2"
        >
          {Array.from({ length: 10 }).map((_, i) => (
            <svg key={i} width="40" height="40" viewBox="0 0 100 100" className="drop-shadow">
              <use href="#st-marigold" />
            </svg>
          ))}
        </div>
      )}

      {/* Icon-only Skip button */}
      <button
        type="button"
        aria-label={me.opening.skipAriaLabel}
        onClick={(e) => {
          e.stopPropagation();
          finishIntro();
        }}
        className="absolute right-4 top-10 z-40 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#1B1220] bg-[#F6EBD3] text-[#1B1220] shadow-[3px_3px_0_#1B1220] transition-transform hover:scale-105"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          <line x1="6" y1="6" x2="18" y2="18" />
          <line x1="18" y1="6" x2="6" y2="18" />
        </svg>
      </button>

      {/* Stage 1 (0.0 - 1.0s): Doorbell sticker ringing visually */}
      {stage === 'ring' && (
        <div className="relative flex flex-col items-center justify-center" aria-hidden="true">
          <span className="absolute h-44 w-44 animate-ping rounded-full border-4 border-dashed border-[#FFE45C]/60" />
          <span className="absolute h-28 w-28 animate-ping rounded-full border-4 border-[#FF2E93]/70" />
          <div className="sticker-card relative z-10 flex h-24 w-24 items-center justify-center rounded-2xl bg-[#FFE45C]">
            <svg width="58" height="58" viewBox="0 0 80 80">
              <rect x="14" y="10" width="52" height="60" rx="10" fill="#F6EBD3" stroke="#1B1220" strokeWidth="3.5" />
              <circle cx="40" cy="40" r="14" fill="#FF2E93" stroke="#1B1220" strokeWidth="3" />
              <circle cx="40" cy="40" r="5" fill="#FFE45C" />
            </svg>
          </div>
        </div>
      )}

      {/* Stage 2+: Choppy stop-motion sticker collage wall */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {COLLAGE_STICKERS.slice(0, slappedCount).map((s, idx) => (
          <div
            key={s.symbol}
            className="absolute"
            style={{
              left: s.x,
              top: s.y,
              transform: `translate(-50%, -50%) rotate(${s.rot}deg)`,
            }}
          >
            <div className="relative rounded-2xl bg-white p-1 shadow-[4px_5px_0_#1B1220]">
              <svg width="58" height="58" viewBox="0 0 100 100" className="sm:h-[74px] sm:w-[74px]">
                <use href={`#st-${s.symbol}`} />
              </svg>
              {idx === slappedCount - 1 && stage === 'slap' && (
                <svg
                  width="44"
                  height="44"
                  viewBox="0 0 100 100"
                  className="pow-burst absolute -right-4 -top-4"
                >
                  <use href="#st-pow-star" />
                </svg>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Stage 3 & 4: Huge lemon torn-paper blob (R13 inspired, original blossom fill) */}
      {(stage === 'blob' || stage === 'ready' || stage === 'welcome') && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative z-20 mx-4 flex max-w-lg flex-col items-center px-8 py-10 text-center shadow-[10px_10px_0_#1B1220] transition-transform duration-200"
          style={{
            backgroundColor: '#FFE45C',
            borderRadius: '44% 56% 49% 51% / 47% 43% 57% 53%',
            border: '6px solid #FFFFFF',
            outline: '3px solid #1B1220',
            transform: stage === 'welcome' ? 'scaleY(0.9) rotate(-2deg)' : 'scale(1)',
          }}
        >
          {stage === 'welcome' ? (
            <div className="flex flex-col items-center gap-3 py-6">
              <p className="font-baloo text-3xl font-extrabold text-[#1B1220] sm:text-4xl">
                {me.opening.afterWelcome}
              </p>
              <svg width="68" height="68" viewBox="0 0 100 100" aria-hidden="true">
                <use href="#st-chai-glass" />
              </svg>
            </div>
          ) : (
            <>
              <div className="flex flex-col items-center leading-none">
                <span
                  className="font-modak painted-blossom-pink block text-5xl sm:text-7xl"
                  style={{ filter: 'drop-shadow(3px 4px 0 #1B1220)' }}
                >
                  {me.opening.devanagariTop}
                </span>

                <span className="font-marker relative my-2 inline-block -rotate-2 text-2xl text-[#1B1220] sm:text-4xl">
                  {me.opening.markerMid}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 220 18"
                    className="mt-0.5 h-3 w-full"
                  >
                    <path
                      d="M6 12 Q110 2 214 11"
                      fill="none"
                      stroke="#FF2E93"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>

                <div className="flex items-center justify-center gap-2">
                  <span
                    className="font-modak painted-blossom-sky block text-5xl sm:text-7xl"
                    style={{ filter: 'drop-shadow(3px 4px 0 #17205E)' }}
                  >
                    {me.opening.devanagariBottom}
                  </span>
                  <span
                    aria-hidden="true"
                    className="sticker-card zine-boil inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#FF2E93] font-bowlby text-4xl text-[#FFE45C] sm:h-16 sm:w-16"
                  >
                    {me.opening.questionMark}
                  </span>
                </div>
              </div>

              {stage === 'ready' && (
                <button
                  type="button"
                  aria-label={me.opening.buttonAriaLabel}
                  onClick={triggerWelcome}
                  className="sticker-card sticker-peel mt-6 min-h-[48px] rounded-2xl bg-[#FF2E93] px-7 py-3 font-baloo text-xl font-extrabold text-[#F6EBD3] transition-transform duration-150 hover:scale-105 hover:-rotate-2"
                >
                  {me.opening.buttonLabel}
                </button>
              )}
            </>
          )}
        </div>
      )}

      {/* Peeking gossip character from bottom corner with hand cupped to mouth */}
      {(stage === 'blob' || stage === 'ready') && (
        <div aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 z-30 sm:left-8">
          <GossipCharacter index={1} mood="whisper" facing="right" size={104} />
        </div>
      )}
    </div>
  );
}
