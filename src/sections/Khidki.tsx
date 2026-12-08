import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { me } from '../content/me';
import { MandalaTile } from '../art/Patterns';
import { TextSticker } from '../art/Sticker';
import type { PerfTier } from '../motion/getTier';
import { usePauseOffscreen } from '../motion/usePauseOffscreen';

/**
 * 7.10 KHULI KHIDKI (Settle, live, love + sealed dream shop, R9 + R15)
 * Colours: dusk lilac (#4F3399 / #9B6BFF), window amber (#FFC800), mint (#7BE0B5).
 * Composition: warm lit arched window with faceless silhouettes around tea cups, scroll-growing seedling, twinkling stars, and sealed shop-front with padlock & paper crane (zero details).
 * Animation signature: LIGHTS ON (flicker glow up, stepped stars, scroll seedling growth).
 */
export function Khidki({ tier }: { tier: PerfTier }) {
  const { ref, paused } = usePauseOffscreen(tier);
  const glowRef = useRef<SVGRectElement | null>(null);
  const seedlingRef = useRef<SVGGElement | null>(null);

  useEffect(() => {
    if (tier === 'static' || typeof window === 'undefined' || !ref.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (glowRef.current) {
        gsap.fromTo(
          glowRef.current,
          { opacity: 0.3 },
          {
            opacity: 1,
            ease: 'steps(6)',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 75%',
              end: 'center center',
              scrub: 0.3,
            },
          },
        );
      }
      if (seedlingRef.current) {
        gsap.fromTo(
          seedlingRef.current,
          { scaleY: 0.4, transformOrigin: 'bottom center' },
          {
            scaleY: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 75%',
              end: 'center center',
              scrub: 0.4,
            },
          },
        );
      }
    }, ref);

    return () => ctx.revert();
  }, [tier, ref]);

  return (
    <section
      id="khidki"
      ref={(node) => {
        ref.current = node;
      }}
      className={`section-cv tear-top-a paper-grain relative -mt-4 overflow-hidden bg-[#4A2E8C] px-4 py-16 text-[#F6EBD3] sm:px-8 sm:py-22 ${
        paused ? 'loops-paused' : ''
      }`}
    >
      <div className="mx-auto max-w-5xl">
        {/* Jewel-toned R9 tile header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <TextSticker word={me.stickerWords[12]} shape="ribbon" bg="#7BE0B5" fg="#1B1220" index={3} tier={tier} />
            <h2
              className="font-bowlby mt-2 uppercase tracking-wide text-[#FFE45C]"
              style={{
                fontSize: 'clamp(2.2rem, 8.5vw, 5.2rem)',
                textShadow: '5px 5px 0 #1B1220',
              }}
            >
              {me.sectionTitles.khidki}
            </h2>
          </div>

          <div aria-hidden="true" className="flex items-center gap-2">
            <MandalaTile index={8} className="h-11 w-11" />
            <MandalaTile index={9} className="h-11 w-11" />
          </div>
        </div>

        {/* Two-panel composition: Warm Lit Window + Sealed Dream Shop */}
        <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
          {/* Tall Warm Lit Arched Window with family silhouettes & seedling */}
          <div className="doodle-box relative overflow-hidden rounded-3xl bg-[#2E1A61] p-6 md:col-span-7">
            {/* Twinkling stars */}
            <svg viewBox="0 0 420 340" className="w-full" aria-hidden="true">
              {/* Sky stars */}
              {[
                { cx: 44, cy: 36 },
                { cx: 92, cy: 22 },
                { cx: 342, cy: 28 },
                { cx: 382, cy: 56 },
                { cx: 56, cy: 84 },
              ].map((s, i) => (
                <circle
                  key={i}
                  cx={s.cx}
                  cy={s.cy}
                  r={i % 2 === 0 ? 4 : 3}
                  fill="#FFE45C"
                  className={tier !== 'static' ? 'star-twinkle' : ''}
                />
              ))}

              {/* Arched window outer frame */}
              <path
                d="M95 310 L95 130 C95 45, 325 45, 325 130 L325 310 Z"
                fill="#7BE0B5"
                stroke="#1B1220"
                strokeWidth="4"
              />

              {/* Warm amber lamplight inside window */}
              <clipPath id="khidki-arch-clip">
                <path d="M112 296 L112 132 C112 64, 308 64, 308 132 L308 296 Z" />
              </clipPath>
              <g clipPath="url(#khidki-arch-clip)">
                <rect ref={glowRef} x="110" y="50" width="200" height="250" fill="#FFC800" />
                {/* Hanging lamp */}
                <line x1="210" y1="60" x2="210" y2="112" stroke="#1B1220" strokeWidth="3" />
                <polygon points="190,112 230,112 238,132 182,132" fill="#FF8A00" stroke="#1B1220" strokeWidth="2.5" />

                {/* Small nameless, faceless silhouettes around a table with cups */}
                <circle cx="154" cy="206" r="14" fill="#1B1220" />
                <path d="M132 260 C134 226, 174 226, 176 260 Z" fill="#1B1220" />

                <circle cx="210" cy="198" r="15" fill="#1B1220" />
                <path d="M186 260 C188 220, 232 220, 234 260 Z" fill="#1B1220" />

                <circle cx="266" cy="208" r="14" fill="#1B1220" />
                <path d="M244 260 C246 228, 286 228, 288 260 Z" fill="#1B1220" />

                {/* Table + tea cups */}
                <rect x="130" y="256" width="160" height="40" fill="#7A1534" stroke="#1B1220" strokeWidth="3" />
                <rect x="166" y="242" width="14" height="14" rx="2" fill="#F6EBD3" stroke="#1B1220" strokeWidth="2" />
                <rect x="204" y="242" width="14" height="14" rx="2" fill="#F6EBD3" stroke="#1B1220" strokeWidth="2" />
                <rect x="242" y="242" width="14" height="14" rx="2" fill="#F6EBD3" stroke="#1B1220" strokeWidth="2" />
              </g>

              {/* Window sill */}
              <rect x="82" y="294" width="256" height="20" rx="5" fill="#D2551B" stroke="#1B1220" strokeWidth="3.5" />

              {/* Seedling growing on the sill */}
              <g ref={seedlingRef}>
                <rect x="108" y="274" width="24" height="20" rx="3" fill="#FF8A00" stroke="#1B1220" strokeWidth="2.5" />
                <line x1="120" y1="274" x2="120" y2="240" stroke="#43B02A" strokeWidth="4" strokeLinecap="round" />
                <path d="M120 254 C104 248, 102 234, 116 234 C122 240, 122 248, 120 254 Z" fill="#43B02A" stroke="#1B1220" strokeWidth="2" />
                <path d="M120 248 C136 242, 138 228, 124 228 C118 234, 118 242, 120 248 Z" fill="#7BE0B5" stroke="#1B1220" strokeWidth="2" />
              </g>
            </svg>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <TextSticker word={me.stickerWords[11]} shape="oval" bg="#FFE45C" fg="#1B1220" index={1} tier={tier} />
              <TextSticker word={me.stickerWords[13]} shape="plaque" bg="#7BE0B5" fg="#1B1220" index={4} tier={tier} />
            </div>
          </div>

          {/* Sealed Dream Shop (closed shutter, warm light underneath, paper crane, padlock; NO extra details) */}
          <div className="doodle-box relative flex flex-col items-center rounded-3xl bg-[#2E1A61] p-6 md:col-span-5">
            <svg viewBox="0 0 260 280" className="w-full max-w-[260px]" aria-hidden="true">
              <g stroke="#1B1220" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                {/* Awning */}
                <polygon points="24,42 236,42 246,72 14,72" fill="#FF2E93" />
                <line x1="60" y1="42" x2="54" y2="72" stroke="#FFE45C" strokeWidth="8" />
                <line x1="110" y1="42" x2="108" y2="72" stroke="#FFE45C" strokeWidth="8" />
                <line x1="160" y1="42" x2="162" y2="72" stroke="#FFE45C" strokeWidth="8" />
                <line x1="210" y1="42" x2="216" y2="72" stroke="#FFE45C" strokeWidth="8" />

                {/* Closed corrugated shutter */}
                <rect x="34" y="72" width="192" height="146" fill="#9B6BFF" />
                {[94, 116, 138, 160, 182, 200].map((y) => (
                  <line key={y} x1="34" y1={y} x2="226" y2={y} stroke="#1B1220" strokeWidth="2.2" />
                ))}

                {/* Warm glow leaking underneath */}
                <polygon points="34,218 226,218 242,248 18,248" fill="#FFE45C" />

                {/* Padlock */}
                <rect x="112" y="198" width="36" height="30" rx="5" fill="#FFC800" />
                <path d="M120 198 L120 186 C120 178, 140 178, 140 186 L140 198" fill="none" strokeWidth="4" />
                <circle cx="130" cy="214" r="4" fill="#1B1220" />

                {/* Paper crane perched on step */}
                <polygon points="48,242 74,226 98,240 72,250" fill="#F6EBD3" />
                <polygon points="72,250 62,264 84,262" fill="#7BE0B5" />
              </g>
            </svg>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <TextSticker word={me.stickerWords[7]} shape="ribbon" bg="#FF2E93" fg="#F6EBD3" index={6} tier={tier} />
              <TextSticker word={me.stickerWords[0]} shape="oval" bg="#FFC800" fg="#1B1220" index={2} tier={tier} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
