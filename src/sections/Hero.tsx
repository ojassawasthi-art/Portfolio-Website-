import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { me } from '../content/me';
import { BulbBorder, MandalaTile } from '../art/Patterns';
import { DieCutSticker, TextSticker } from '../art/Sticker';
import { PortfolioDoor } from '../art/PortfolioDoor';
import { getStickerCap, type PerfTier } from '../motion/getTier';
import { usePauseOffscreen } from '../motion/usePauseOffscreen';
import { scrollToTarget } from '../motion/useLenisScroll';
import { emitMarigoldPetals, emitToast } from '../components/GlobalEffects';

const DraggableMotion = lazy(() =>
  import('../motion/DraggableMotion').then((m) => ({ default: m.DraggableMotion })),
);

const HERO_STICKERS = [
  { symbol: 'jootis', pos: 'top-14 left-3 sm:left-6', size: 68 },
  { symbol: 'jhumkas', pos: 'top-16 right-4 sm:right-8', size: 70 },
  { symbol: 'autorickshaw', pos: 'top-40 left-2 sm:left-10', size: 78 },
  { symbol: 'jalebi', pos: 'top-44 right-3 sm:right-12', size: 66 },
  { symbol: 'tabla', pos: 'bottom-44 left-3 sm:left-8', size: 70 },
  { symbol: 'sitar', pos: 'bottom-44 right-3 sm:right-8', size: 72 },
  { symbol: 'mango', pos: 'top-28 left-[22%] hidden lg:block', size: 60 },
  { symbol: 'parrot', pos: 'top-24 right-[22%] hidden lg:block', size: 64 },
  { symbol: 'elephant', pos: 'bottom-28 left-[14%] hidden md:block', size: 76 },
  { symbol: 'bangles', pos: 'bottom-28 right-[14%] hidden md:block', size: 66 },
  { symbol: 'disco-ball', pos: 'top-12 left-[44%] hidden md:block', size: 62 },
  { symbol: 'potli', pos: 'top-[52%] left-4 hidden xl:block', size: 64 },
  { symbol: 'radio', pos: 'top-[54%] right-4 hidden xl:block', size: 68 },
  { symbol: 'postbox', pos: 'bottom-64 left-[28%] hidden xl:block', size: 60 },
  { symbol: 'lotus', pos: 'top-36 right-[32%] hidden xl:block', size: 58 },
  { symbol: 'dove', pos: 'top-20 left-[34%] hidden xl:block', size: 60 },
  { symbol: 'dholak', pos: 'bottom-56 right-[26%] hidden xl:block', size: 62 },
  { symbol: 'chai-glass', pos: 'top-[68%] left-[8%] hidden lg:block', size: 60 },
  { symbol: 'kulhad', pos: 'top-[68%] right-[8%] hidden lg:block', size: 58 },
  { symbol: 'samosa', pos: 'bottom-36 left-[34%] hidden xl:block', size: 56 },
  { symbol: 'hand-mirror', pos: 'bottom-36 right-[34%] hidden xl:block', size: 58 },
  { symbol: 'umbrella', pos: 'top-[32%] left-[12%] hidden xl:block', size: 62 },
  { symbol: 'marigold', pos: 'top-[34%] right-[12%] hidden xl:block', size: 56 },
  { symbol: 'kettle', pos: 'bottom-[18%] left-[4%] hidden lg:block', size: 62 },
  { symbol: 'tiger', pos: 'bottom-[18%] right-[4%] hidden lg:block', size: 66 },
  { symbol: 'chaat-stamp', pos: 'top-[62%] left-[22%] hidden 2xl:block', size: 58 },
  { symbol: 'doodle-card', pos: 'top-[62%] right-[22%] hidden 2xl:block', size: 58 },
] as const;

const PORTRAIT_BORDER_TOKENS = ['#FFFFFF', '#FFE45C', '#00A6A6', '#52C7FF', '#B6FF3B', '#FF8A00'];

/**
 * 7.1 HERO 'POSTER WALL'
 * Colours: pink field (#FF2E93), turmeric (#FFC800), peacock (#00A6A6), ink (#1B1220), yellow bulb-dot border.
 * Composition: R6 + R16 poster collage.
 * Animation signature: COLLAGE ASSEMBLY + 3-frame boil + desktop pointer parallax + wobble filter on high tier.
 */
export function Hero({ tier }: { tier: PerfTier }) {
  const { ref, paused } = usePauseOffscreen(tier);
  const [borderIdx, setBorderIdx] = useState(0);
  const [photoFailed, setPhotoFailed] = useState(false);
  const [wobbleIdx, setWobbleIdx] = useState(0);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const pressTimerRef = useRef<number>(0);

  const visibleStickers = HERO_STICKERS.slice(0, getStickerCap(tier, 'hero'));

  // Cycle between 3 static SVG displacement filters ONLY on hero title & ONLY on 'high' tier
  useEffect(() => {
    if (tier !== 'high' || paused) return;
    const id = window.setInterval(() => {
      setWobbleIdx((prev) => (prev + 1) % 3);
    }, 240);
    return () => window.clearInterval(id);
  }, [tier, paused]);

  // Subtle desktop pointer parallax
  useEffect(() => {
    if (tier !== 'high' || typeof window === 'undefined') return;
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 14;
      const ny = (e.clientY / window.innerHeight - 0.5) * 10;
      setParallax({ x: nx, y: ny });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [tier]);

  const startHindiLongPress = () => {
    window.clearTimeout(pressTimerRef.current);
    pressTimerRef.current = window.setTimeout(() => {
      emitMarigoldPetals();
      emitToast(me.stickerWords[1]); // 'Arre waah'
    }, 520);
  };

  const endHindiLongPress = () => {
    window.clearTimeout(pressTimerRef.current);
  };

  return (
    <section
      id="hero"
      ref={(node) => {
        ref.current = node;
      }}
      className={`paper-grain relative min-h-[92vh] overflow-hidden bg-[#FF2E93] pt-9 pb-14 text-[#1B1220] ${
        paused ? 'loops-paused' : ''
      }`}
    >
      {/* R6 yellow bulb-dot chasing border */}
      <div className="mx-3 rounded-3xl border-[3px] border-[#1B1220] bg-[#FF2E93] p-3 sm:mx-6 sm:p-6">
        <BulbBorder count={22} color="#FFE45C" altColor="#FFC800" className="mb-4" />

        {/* Decorative layered mandala corner tiles (R7 + R16) */}
        <div aria-hidden="true" className="pointer-events-none absolute left-5 top-20 hidden opacity-90 sm:block">
          <MandalaTile index={0} className="h-14 w-14 -rotate-6" />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute right-6 top-20 hidden opacity-90 sm:block">
          <MandalaTile index={1} className="h-14 w-14 rotate-6" />
        </div>

        {/* Scattered die-cut sticker collage (R1, R2, R18) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
          style={
            tier === 'high'
              ? {
                  transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
                  transition: 'transform 0.25s ease-out',
                }
              : undefined
          }
        >
          {visibleStickers.map((st, idx) => (
            <div key={st.symbol} className={`pointer-events-auto absolute ${st.pos}`}>
              <DieCutSticker
                symbol={st.symbol}
                size={st.size}
                index={idx}
                tier={tier}
                isHero
              />
            </div>
          ))}
        </div>

        {/* Main Hero Poster Focal Composition */}
        <div className="relative z-20 mx-auto flex max-w-5xl flex-col items-center py-6 text-center sm:py-10">
          {/* Top sticker accents (R14 words from section 3 only) */}
          <div className="mb-3 flex flex-wrap items-center justify-center gap-3">
            <TextSticker word={me.stickerWords[22]} shape="ribbon" bg="#FFE45C" fg="#1B1220" index={1} tier={tier} />
            <button
              type="button"
              onPointerDown={startHindiLongPress}
              onPointerUp={endHindiLongPress}
              onPointerLeave={endHindiLongPress}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  emitMarigoldPetals();
                }
              }}
              aria-label={me.hindiName}
              className="sticker-card sticker-peel min-h-[44px] -rotate-2 rounded-xl bg-[#FFC800] px-4 py-1 font-modak text-2xl text-[#17205E] transition-transform hover:scale-105 sm:text-3xl"
            >
              {me.hindiName}
            </button>
            <TextSticker word={me.stickerWords[19]} shape="oval" bg="#00A6A6" fg="#F6EBD3" index={4} tier={tier} />
          </div>

          {/* Primary H1: 'Ojas' (Shrikhand) + 'Awasthi' (Bowlby One) painted letters with peach offset shadow */}
          <h1
            aria-label={me.name}
            className="relative my-2 flex flex-col items-center leading-[0.88] tracking-tight"
            style={{
              filter: tier === 'high' ? `url(#wobble-${wobbleIdx})` : undefined,
            }}
          >
            <span className="sr-only">{me.name}</span>
            <span
              aria-hidden="true"
              className="font-shrikhand painted-stripes-peach block"
              style={{
                fontSize: 'clamp(3.6rem, 15vw, 10.5rem)',
                filter: 'drop-shadow(6px 7px 0 #1B1220) drop-shadow(3px 3px 0 #FF8A00)',
              }}
            >
              {me.firstName}
            </span>
            <span
              aria-hidden="true"
              className="font-bowlby painted-dots-cream -mt-2 block uppercase sm:-mt-4"
              style={{
                fontSize: 'clamp(2.8rem, 12vw, 8.2rem)',
                filter: 'drop-shadow(6px 7px 0 #1B1220) drop-shadow(3px 3px 0 #FFC800)',
              }}
            >
              {me.lastName}
            </span>
          </h1>

          {/* Center split: Die-cut Portrait Sticker + Taped Paper Strip */}
          <div className="mt-6 grid w-full max-w-3xl grid-cols-1 items-center gap-8 md:grid-cols-12">
            {/* Portrait Die-Cut Sticker (tap cycles border token, fast drag shouts 'Shh!') */}
            <div className="flex justify-center md:col-span-5">
              {(() => {
                const portraitInner = (
                  <div className="relative inline-block">
                    {/* Two translucent tape strips */}
                    <span
                      aria-hidden="true"
                      className="tape-strip pointer-events-none absolute -top-3 left-6 z-20 h-6 w-20 -rotate-12"
                    />
                    <span
                      aria-hidden="true"
                      className="tape-strip pointer-events-none absolute -bottom-3 right-5 z-20 h-6 w-20 rotate-6"
                    />

                    <button
                      type="button"
                      onClick={() => setBorderIdx((i) => (i + 1) % PORTRAIT_BORDER_TOKENS.length)}
                      aria-label={me.ui.portraitCycleAria}
                      className="sticker-peel relative block h-56 w-52 overflow-hidden rounded-[2rem_1.2rem_2.2rem_1.4rem] bg-[#17205E] shadow-[7px_8px_0_#1B1220] transition-transform duration-200 hover:scale-[1.03] sm:h-64 sm:w-56"
                      style={{
                        border: `8px solid ${PORTRAIT_BORDER_TOKENS[borderIdx]}`,
                        outline: '2.5px solid #1B1220',
                      }}
                    >
                      {!photoFailed ? (
                        <img
                          src={me.photo}
                          alt={me.photoAlt}
                          width={224}
                          height={256}
                          loading="eager"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() => setPhotoFailed(true)}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-[#17205E] p-4 text-center">
                          <span className="font-shrikhand text-7xl text-[#FFE45C] drop-shadow-[4px_4px_0_#FF2E93]">
                            {me.photoFallback}
                          </span>
                          <span className="mt-2 font-baloo text-sm font-bold text-[#F6EBD3]">
                            {me.name}
                          </span>
                        </div>
                      )}
                    </button>
                  </div>
                );

                if (tier === 'static') return portraitInner;

                return (
                  <Suspense fallback={portraitInner}>
                    <DraggableMotion
                      rot={0}
                      snapToOrigin
                      onFastShake={() => emitToast(me.stickerWords[0])}
                    >
                      {portraitInner}
                    </DraggableMotion>
                  </Suspense>
                );
              })()}
            </div>

            {/* Taped Paper Strip with tagline, heroLine, roles, CTAs */}
            <div className="relative md:col-span-7">
              <span
                aria-hidden="true"
                className="tape-strip pointer-events-none absolute -top-3 right-10 z-20 h-6 w-24 rotate-3"
              />
              <div className="doodle-box relative -rotate-1 rounded-2xl bg-[#F6EBD3] p-5 text-left text-[#1B1220] sm:p-6">
                <div className="flex items-start gap-2">
                  <svg
                    aria-hidden="true"
                    width="34"
                    height="26"
                    viewBox="0 0 40 30"
                    className="mt-1 shrink-0"
                  >
                    <path
                      d="M4 16 Q18 6 32 16 M24 8 L34 16 L24 23"
                      fill="none"
                      stroke="#FF2E93"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div>
                    <p className="font-baloo text-xl font-extrabold leading-snug text-[#17205E] sm:text-2xl">
                      {me.heroLine}
                    </p>
                    <p className="mt-1 font-mukta text-base font-semibold text-[#1B1220] sm:text-lg">
                      {me.tagline}
                    </p>
                  </div>
                </div>

                {/* Clean unboxed typographic metadata separator list for roles */}
                <p className="mt-3 border-t-2 border-dashed border-[#1B1220]/25 pt-3 font-mukta text-sm font-semibold text-[#1B1220]/90 sm:text-base">
                  {me.roles.join(' · ')}
                </p>

                <p className="mt-2 font-caveat text-xl text-[#7A1534]">
                  {me.location}
                </p>
              </div>

              {/* Action controls: 'Aao Chugli Karein' scroll button + PortfolioDoor bus */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-4 md:justify-start">
                <button
                  type="button"
                  onClick={() => scrollToTarget('#chugli')}
                  className="sticker-card sticker-peel min-h-[48px] -rotate-2 rounded-2xl bg-[#FFE45C] px-6 py-3 font-baloo text-lg font-extrabold text-[#1B1220] transition-transform duration-150 hover:scale-105 hover:rotate-0"
                >
                  {me.chugliHeading.latin} ↓
                </button>

                <PortfolioDoor variant="bus" />
              </div>
            </div>
          </div>
        </div>

        <BulbBorder count={22} color="#FFE45C" altColor="#FFC800" className="mt-4" />
      </div>

      {/* Tilted ticker marquee band across the lower edge */}
      <div
        aria-hidden="true"
        className="relative z-20 -mx-4 mt-8 -rotate-1 border-y-[3px] border-[#1B1220] bg-[#FFC800] py-2.5 shadow-[0_4px_0_#1B1220]"
      >
        <div className="ticker-track font-baloo text-lg font-extrabold tracking-wide text-[#1B1220] sm:text-xl">
          {[...me.ticker, ...me.ticker, ...me.ticker, ...me.ticker].map((word, idx) => (
            <span key={idx} className="mx-4 inline-flex items-center gap-4 whitespace-nowrap">
              <span>{word}</span>
              <span className="inline-block h-2.5 w-2.5 rotate-45 bg-[#FF2E93] ring-1 ring-[#1B1220]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
