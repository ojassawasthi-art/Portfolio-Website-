import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { me } from '../content/me';
import { GossipCharacter } from '../art/GossipCast';
import { DieCutSticker, TextSticker } from '../art/Sticker';
import { PortfolioDoor } from '../art/PortfolioDoor';
import { RupeeText } from '../components/RupeeText';
import type { PerfTier } from '../motion/getTier';
import { usePauseOffscreen } from '../motion/usePauseOffscreen';

/**
 * 7.4 KAAM (Work experience as gossip, W1 to W7)
 * Colours: peacock teal (#00A6A6), saffron (#FF8A00), ink (#1B1220), receipt cream (#F6EBD3).
 * Composition: shop shutter alley with swinging hanger, parcels, courier bicycle, growing coin stack, stepped till receipt.
 * Animation signature: SHUTTER AND PRINT.
 */
export function Kaam({ tier }: { tier: PerfTier }) {
  const { ref, paused } = usePauseOffscreen(tier);
  const shutterRef = useRef<HTMLDivElement | null>(null);
  const bikeRef = useRef<SVGSVGElement | null>(null);
  const [coinCount, setCoinCount] = useState(tier === 'static' ? me.kaam.length : 1);
  const [receiptLines, setReceiptLines] = useState(tier === 'static' ? 4 : 1);

  const bubbles = me.kaam.filter((b) => b.text.trim().length > 0);

  useEffect(() => {
    if (tier === 'static' || typeof window === 'undefined' || !ref.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (shutterRef.current) {
        gsap.fromTo(
          shutterRef.current,
          { scaleY: 1 },
          {
            scaleY: 0.16,
            transformOrigin: 'top center',
            ease: 'steps(8)',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 75%',
              end: 'top 20%',
              scrub: 0.4,
            },
          },
        );
      }

      if (bikeRef.current) {
        gsap.fromTo(
          bikeRef.current,
          { xPercent: -40 },
          {
            xPercent: 45,
            ease: 'none',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          },
        );
      }

      ScrollTrigger.create({
        trigger: ref.current,
        start: 'top 65%',
        end: 'bottom 65%',
        onUpdate: (self) => {
          const nextCoins = Math.max(1, Math.min(bubbles.length, Math.ceil(self.progress * bubbles.length)));
          setCoinCount(nextCoins);
          const nextLines = Math.max(1, Math.min(4, Math.ceil(self.progress * 6)));
          setReceiptLines(nextLines);
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [tier, bubbles.length, ref]);

  if (bubbles.length === 0) return null;

  const w1 = bubbles[0];

  return (
    <section
      id="kaam"
      ref={(node) => {
        ref.current = node;
      }}
      className={`section-cv tear-top-b paper-grain relative -mt-4 overflow-hidden bg-[#00A6A6] px-4 py-16 text-[#1B1220] sm:px-8 sm:py-22 ${
        paused ? 'loops-paused' : ''
      }`}
    >
      <div className="mx-auto max-w-5xl">
        {/* Shopfront shutter frame revealing the title + shirt rail */}
        <div className="doodle-box relative overflow-hidden rounded-3xl bg-[#17205E] p-6 text-[#F6EBD3] sm:p-8">
          {/* Rolling corrugated shutter overlay (rolls up on scroll) */}
          {tier !== 'static' && (
            <div
              ref={shutterRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-full border-b-4 border-[#1B1220] bg-[#3E5C8A]"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(to bottom, rgba(27,18,32,0.35) 0 3px, transparent 3px 18px)',
              }}
            />
          )}

          <div className="relative z-10 flex flex-col items-center justify-between gap-6 md:flex-row">
            <div>
              <TextSticker word={me.stickerWords[20]} shape="ribbon" bg="#FF8A00" fg="#1B1220" index={2} tier={tier} />
              <h2
                className="font-bowlby mt-2 uppercase tracking-wide text-[#FFE45C]"
                style={{
                  fontSize: 'clamp(2.4rem, 9vw, 5.5rem)',
                  textShadow: '5px 5px 0 #1B1220',
                }}
              >
                {me.sectionTitles.kaam}
              </h2>
            </div>

            {/* Alley props: hanging shirt rail, parcels, coin stack */}
            <div aria-hidden="true" className="flex items-end gap-5">
              {/* Swinging shirt rail */}
              <svg width="110" height="84" viewBox="0 0 120 90">
                <g stroke="#1B1220" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="8" y1="16" x2="112" y2="16" stroke="#FFE45C" strokeWidth="4" />
                  <g className={tier !== 'static' ? 'zine-boil-slow non-hero-boil' : ''}>
                    <path d="M36 16 L36 26 L20 38 L52 38 Z" fill="#FF8A00" />
                    <rect x="24" y="38" width="24" height="36" rx="3" fill="#FF2E93" />
                  </g>
                  <path d="M84 16 L84 26 L68 38 L100 38 Z" fill="#FFE45C" />
                  <rect x="72" y="38" width="24" height="36" rx="3" fill="#7BE0B5" />
                </g>
              </svg>

              {/* Growing coin stack (1 coin per bubble) */}
              <div className="flex flex-col-reverse items-center pb-1">
                {Array.from({ length: coinCount }).map((_, idx) => (
                  <span
                    key={idx}
                    className="-mt-1.5 block h-3.5 w-10 rounded-full border-2 border-[#1B1220] bg-[#FFC800]"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stepped paper receipt feeding out of a till (prints W1) + Alley Chat Wall */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left column: Till & Stepped Paper Receipt */}
          <div className="lg:col-span-4">
            <div className="doodle-box rounded-t-2xl bg-[#FF8A00] p-4 text-center">
              <div
                aria-hidden="true"
                className="mx-auto mb-2 h-3 w-4/5 rounded-full bg-[#1B1220]"
              />
              {/* Paper receipt */}
              <div
                className="mx-auto overflow-hidden border-2 border-[#1B1220] bg-[#F6EBD3] px-4 py-5 text-left font-mukta text-sm text-[#1B1220] shadow-[3px_4px_0_#1B1220] transition-all duration-300"
                style={{
                  clipPath:
                    'polygon(0 0, 100% 0, 100% 96%, 92% 100%, 84% 96%, 76% 100%, 68% 96%, 60% 100%, 52% 96%, 44% 100%, 36% 96%, 28% 100%, 20% 96%, 12% 100%, 4% 96%, 0 100%)',
                }}
              >
                <p className="font-baloo text-base font-extrabold uppercase tracking-wider text-[#17205E]">
                  {me.sectionTitles.kaam} · {w1.id}
                </p>
                <div className="my-2 border-t-2 border-dashed border-[#1B1220]/40" />
                <p className="leading-relaxed">
                  <RupeeText text={w1.text} />
                </p>
                {receiptLines >= 3 && (
                  <p className="mt-3 border-t border-dashed border-[#1B1220]/30 pt-2 font-caveat text-lg text-[#7A1534]">
                    {me.stickerWords[21]}
                  </p>
                )}
              </div>
            </div>

            {/* Crossing courier bicycle */}
            <div aria-hidden="true" className="mt-6 overflow-hidden py-2">
              <svg ref={bikeRef} width="128" height="72" viewBox="0 0 140 80">
                <g stroke="#1B1220" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
                  <circle cx="32" cy="54" r="18" fill="#F6EBD3" />
                  <circle cx="104" cy="54" r="18" fill="#F6EBD3" />
                  <path d="M32 54 L62 54 L84 28 L46 28 Z M84 28 L104 54 M84 28 L92 16 L102 16" stroke="#FF8A00" strokeWidth="4" />
                  <rect x="20" y="16" width="24" height="16" rx="2" fill="#FFE45C" />
                  <line x1="20" y1="24" x2="44" y2="24" />
                </g>
              </svg>
            </div>
          </div>

          {/* Right column: Work Experience Gossip Bubbles W1–W7 */}
          <ol className="space-y-5 lg:col-span-8">
            {bubbles.map((b, idx) => (
              <li
                key={b.id}
                className={`flex items-start gap-3 ${idx % 2 === 1 ? 'sm:pl-8' : ''}`}
              >
                <GossipCharacter
                  index={b.speaker}
                  mood={b.hasPortfolioDoor ? 'giggle' : 'nod'}
                  facing="right"
                  size={64}
                />
                <div className="doodle-box flex-1 rounded-2xl bg-[#F6EBD3] p-4 text-[#1B1220] sm:p-5">
                  <p className="font-mukta text-base leading-relaxed sm:text-lg">
                    <RupeeText text={b.text} />
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    {b.hasPortfolioDoor && <PortfolioDoor variant="bus" />}
                    {b.sticker && (
                      <div className="ml-auto">
                        <DieCutSticker
                          symbol={b.sticker}
                          size={50}
                          index={idx + 3}
                          tier={tier}
                          draggable={false}
                          peel={false}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
