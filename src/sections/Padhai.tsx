import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { me } from '../content/me';
import { GossipCharacter } from '../art/GossipCast';
import { DieCutSticker, TextSticker } from '../art/Sticker';
import type { PerfTier } from '../motion/getTier';
import { usePauseOffscreen } from '../motion/usePauseOffscreen';
import { scrollToTarget } from '../motion/useLenisScroll';

/**
 * 7.5 PADHAI (Education as gossip, P1 to P5)
 * Colours: board green (#1D5C45), chalk white (#F6EBD3), cobalt (#1F3BCC), lemon (#FFE45C).
 * Composition: classroom blackboard on a wooden bench, hopscotch path 1–5, school bell, wall clock, doodle clouds.
 * Animation signature: CHALK DRAW and WIPE (stroke-dashoffset + duster clip-path wipe between P3 and P4).
 */
export function Padhai({ tier }: { tier: PerfTier }) {
  const { ref, paused } = usePauseOffscreen(tier);
  const chalkPathRef = useRef<SVGPathElement | null>(null);
  const dusterRef = useRef<HTMLDivElement | null>(null);

  const bubbles = me.padhai.filter((b) => b.text.trim().length > 0);

  useEffect(() => {
    if (tier === 'static' || typeof window === 'undefined' || !ref.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (chalkPathRef.current) {
        const len = chalkPathRef.current.getTotalLength();
        gsap.fromTo(
          chalkPathRef.current,
          { strokeDasharray: len, strokeDashoffset: len },
          {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 75%',
              end: 'center center',
              scrub: 0.4,
            },
          },
        );
      }
      if (dusterRef.current) {
        gsap.fromTo(
          dusterRef.current,
          { xPercent: -30 },
          {
            xPercent: 180,
            ease: 'steps(10)',
            scrollTrigger: {
              trigger: dusterRef.current,
              start: 'top 80%',
              end: 'top 35%',
              scrub: 0.4,
            },
          },
        );
      }
    }, ref);

    return () => ctx.revert();
  }, [tier, ref]);

  if (bubbles.length === 0) return null;

  return (
    <section
      id="padhai"
      ref={(node) => {
        ref.current = node;
      }}
      className={`section-cv tear-top-c paper-grain relative -mt-4 overflow-hidden bg-[#1D5C45] px-4 py-16 text-[#F6EBD3] sm:px-8 sm:py-22 ${
        paused ? 'loops-paused' : ''
      }`}
    >
      <div className="mx-auto max-w-5xl">
        {/* Wooden Blackboard Frame */}
        <div className="rounded-3xl border-[10px] border-[#8B4B24] bg-[#164A37] p-5 shadow-[8px_8px_0_#1B1220] ring-3 ring-[#1B1220] sm:p-8">
          {/* Chalkboard header row: Wall clock, Title + chalk underline, Doodle clouds (NO map, NO place names) */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b-2 border-dashed border-[#F6EBD3]/35 pb-5">
            <div className="flex items-center gap-4">
              {/* Wall clock */}
              <svg width="56" height="56" viewBox="0 0 64 64" aria-hidden="true" className="shrink-0">
                <circle cx="32" cy="32" r="28" fill="#F6EBD3" stroke="#1B1220" strokeWidth="3" />
                <circle cx="32" cy="32" r="22" fill="#FFE45C" stroke="#1B1220" strokeWidth="2" />
                <line x1="32" y1="32" x2="32" y2="18" stroke="#1B1220" strokeWidth="3" strokeLinecap="round" />
                <line x1="32" y1="32" x2="43" y2="36" stroke="#1F3BCC" strokeWidth="3" strokeLinecap="round" />
                <circle cx="32" cy="32" r="3" fill="#1B1220" />
              </svg>
              <div>
                <h2
                  className="font-bowlby uppercase tracking-wide text-[#FFE45C]"
                  style={{
                    fontSize: 'clamp(2.4rem, 8.5vw, 5rem)',
                    textShadow: '4px 4px 0 #1B1220',
                  }}
                >
                  {me.sectionTitles.padhai}
                </h2>
                <svg aria-hidden="true" viewBox="0 0 260 16" className="mt-1 h-4 w-56">
                  <path
                    ref={chalkPathRef}
                    d="M4 10 Q70 2 132 11 T254 8"
                    fill="none"
                    stroke="#F6EBD3"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            {/* Doodle clouds (explicitly no map, no names) */}
            <div aria-hidden="true" className="flex items-center gap-3">
              <svg width="88" height="48" viewBox="0 0 110 56">
                <path
                  d="M22 44 C10 44, 8 28, 20 26 C22 12, 44 8, 54 18 C64 8, 86 12, 88 26 C100 28, 98 44, 86 44 Z"
                  fill="none"
                  stroke="#F6EBD3"
                  strokeWidth="2.8"
                  strokeDasharray="6 4"
                />
              </svg>
              <TextSticker word={me.stickerWords[11]} shape="square" bg="#FFE45C" fg="#1B1220" index={4} tier={tier} />
            </div>
          </div>

          {/* Hopscotch squares 1–5 + Chalk speech bubbles P1–P5 */}
          <ol className="space-y-6">
            {bubbles.map((b, idx) => (
              <li key={b.id} className="space-y-4">
                {/* Chalkboard duster wipe between P3 (idx 2) and P4 (idx 3) */}
                {idx === 3 && (
                  <div
                    aria-hidden="true"
                    className="relative my-4 overflow-hidden rounded-xl border border-dashed border-[#F6EBD3]/40 bg-[#F6EBD3]/10 py-3"
                  >
                    <div
                      ref={dusterRef}
                      className="inline-flex items-center gap-2 rounded-lg border-2 border-[#1B1220] bg-[#D2551B] px-4 py-1.5 shadow-[3px_3px_0_#1B1220]"
                    >
                      <span className="h-3 w-12 rounded-sm bg-[#FFE45C]" />
                    </div>
                  </div>
                )}

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  {/* Hopscotch number square */}
                  <div
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border-[2.5px] border-dashed border-[#FFE45C] bg-[#1F3BCC] font-gochi text-2xl text-[#FFE45C] shadow-[3px_3px_0_#1B1220]"
                  >
                    {idx + 1}
                  </div>

                  <div className="flex flex-1 items-start gap-3">
                    <GossipCharacter index={b.speaker} mood="nod" facing="right" size={62} />

                    <div className="flex-1 rounded-2xl border-2 border-dashed border-[#F6EBD3]/80 bg-[#1B4F3C] p-4 text-[#F6EBD3] shadow-[4px_4px_0_#1B1220] sm:p-5">
                      <p className="font-gochi text-xl leading-relaxed tracking-wide text-[#F6EBD3] sm:text-2xl">
                        {b.text}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                        {b.scrollToId && (
                          <button
                            type="button"
                            onClick={() => scrollToTarget(`#${b.scrollToId}`)}
                            className="sticker-card sticker-peel min-h-[44px] rounded-xl bg-[#FFE45C] px-4 py-1.5 font-baloo text-base font-extrabold text-[#1B1220] transition-transform hover:scale-105"
                          >
                            {me.ui.tamgeJumpLabel} ↓
                          </button>
                        )}
                        {b.sticker && (
                          <div className="ml-auto">
                            <DieCutSticker
                              symbol={b.sticker}
                              size={50}
                              index={idx + 7}
                              tier={tier}
                              draggable={false}
                              peel={false}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          {/* Wooden chalk tray / classroom bench at bottom */}
          <div
            aria-hidden="true"
            className="mt-8 flex items-center justify-between rounded-xl border-2 border-[#1B1220] bg-[#8B4B24] px-6 py-2.5 shadow-[0_4px_0_#1B1220]"
          >
            <span className="h-2.5 w-14 rounded-full bg-[#F6EBD3]" />
            <span className="h-2.5 w-10 rounded-full bg-[#FFE45C]" />
            <span className="h-2.5 w-16 rounded-full bg-[#52C7FF]" />
          </div>
        </div>
      </div>
    </section>
  );
}
