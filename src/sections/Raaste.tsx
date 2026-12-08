import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { me } from '../content/me';
import { BulbBorder } from '../art/Patterns';
import { PortfolioDoor } from '../art/PortfolioDoor';
import { getSafeHref } from '../lib/safeLinks';
import { emitToast } from '../components/GlobalEffects';
import type { PerfTier } from '../motion/getTier';
import { usePauseOffscreen } from '../motion/usePauseOffscreen';

function GooglyO({ pupil }: { pupil: { x: number; y: number } }) {
  return (
    <span
      aria-hidden="true"
      className="mx-0.5 inline-flex h-[0.82em] w-[0.82em] items-center justify-center rounded-full border-[3px] border-[#1B1220] bg-white align-baseline"
    >
      <span
        className="block h-[0.38em] w-[0.38em] rounded-full bg-[#1B1220] transition-transform duration-75"
        style={{ transform: `translate3d(${pupil.x}px, ${pupil.y}px, 0)` }}
      />
    </span>
  );
}

/**
 * 7.11 RAASTE (Links signboard & swinging signposts, R12 + R15)
 * Colours: black panel (#1B1220), nested frame in cobalt (#1F3BCC), red (#E8401C), yellow (#FFC800), green (#43B02A).
 * Slogan 'Aaye ho toh kahani sunke jaana.' in Chango with googly eyes following pointer inside the o's.
 * Six coloured arrow signposts: Portfolio (PortfolioDoor #3), LinkedIn, Instagram, Telegram, Newsletter, Email (+ Copy button & 'Copied!' toast).
 * Decorated bus drives across when section enters.
 * Animation signature: GOOGLY EYES and SIGNPOST SWING.
 */
export function Raaste({ tier }: { tier: PerfTier }) {
  const { ref, paused } = usePauseOffscreen(tier);
  const busRef = useRef<SVGSVGElement | null>(null);
  const [pupil, setPupil] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (tier === 'static' || typeof window === 'undefined') return;

    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 6;
      const ny = (e.clientY / window.innerHeight - 0.5) * 5;
      setPupil({ x: nx, y: ny });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [tier]);

  useEffect(() => {
    if (tier === 'static' || typeof window === 'undefined' || !busRef.current || !ref.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        busRef.current,
        { xPercent: -60 },
        {
          xPercent: 80,
          duration: 2.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 78%',
            once: true,
          },
        },
      );
    }, ref);

    return () => ctx.revert();
  }, [tier, ref]);

  const copyEmail = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      emitToast(me.ui.copiedToast);
    } catch {
      emitToast(me.ui.copiedToast);
    }
  };

  return (
    <section
      id="raaste"
      ref={(node) => {
        ref.current = node;
      }}
      className={`section-cv tear-top-b relative -mt-4 overflow-hidden bg-[#1F3BCC] px-4 py-16 text-[#F6EBD3] sm:px-8 sm:py-22 ${
        paused ? 'loops-paused' : ''
      }`}
    >
      <div className="mx-auto max-w-5xl">
        {/* R15 Nested Truck-Style Signboard Frame: Cobalt -> Red -> Yellow -> Green -> Black panel */}
        <div className="rounded-3xl border-4 border-[#1B1220] bg-[#E8401C] p-3 shadow-[8px_8px_0_#1B1220] sm:p-4">
          <div className="rounded-2xl border-4 border-[#1B1220] bg-[#FFC800] p-2.5 sm:p-3">
            <BulbBorder count={20} color="#FFE45C" altColor="#FF2E93" className="mb-2" />

            <div className="rounded-xl border-4 border-[#1B1220] bg-[#43B02A] p-2.5 sm:p-3">
              {/* Central Black Panel (R12) */}
              <div className="relative rounded-lg border-4 border-[#1B1220] bg-[#1B1220] px-5 py-8 text-center sm:px-10 sm:py-12">
                {/* Corner lotus flourishes */}
                <svg width="42" height="42" viewBox="0 0 100 100" aria-hidden="true" className="absolute left-3 top-3">
                  <use href="#st-lotus" />
                </svg>
                <svg width="42" height="42" viewBox="0 0 100 100" aria-hidden="true" className="absolute right-3 top-3">
                  <use href="#st-lotus" />
                </svg>

                <h2
                  className="font-bowlby uppercase tracking-wider text-[#7BE0B5]"
                  style={{ fontSize: 'clamp(1.7rem, 5vw, 3rem)' }}
                >
                  {me.sectionTitles.raaste}
                </h2>

                {/* Chango Slogan with pointer-tracking Googly Eyes in the 'o's */}
                <p
                  aria-label={me.linksSlogan}
                  className="font-chango mx-auto mt-4 max-w-2xl text-2xl leading-snug text-[#FFE45C] sm:text-4xl"
                  style={{ textShadow: '4px 4px 0 #FF2E93' }}
                >
                  <span className="sr-only">{me.linksSlogan}</span>
                  <span aria-hidden="true">
                    Aaye h
                    <GooglyO pupil={pupil} /> t
                    <GooglyO pupil={pupil} />h kahani sunke jaana.
                  </span>
                </p>

                {/* Signpost Pole + Six Coloured Swinging Arrow Signs */}
                <div className="relative mx-auto mt-10 max-w-xl">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-1/2 w-4 -translate-x-1/2 rounded-full border-2 border-[#1B1220] bg-[#D2551B]"
                  />

                  <ul className="relative z-10 flex flex-col items-center gap-4">
                    {me.links.map((item, idx) => {
                      const tilt = idx % 2 === 0 ? '-rotate-2 origin-left' : 'rotate-2 origin-right';

                      if (item.kind === 'portfolio') {
                        return (
                          <li key={item.id} className={`transition-transform duration-200 hover:rotate-0 ${tilt}`}>
                            <PortfolioDoor variant="sign" />
                          </li>
                        );
                      }

                      const href = getSafeHref(item.url);
                      if (!href) return null;

                      if (item.kind === 'email') {
                        return (
                          <li
                            key={item.id}
                            className={`flex flex-wrap items-center justify-center gap-2 transition-transform duration-200 hover:rotate-0 ${tilt}`}
                          >
                            <a
                              href={href}
                              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border-[3px] border-[#1B1220] px-5 py-2.5 font-baloo text-base font-extrabold shadow-[4px_4px_0_#FFC800] transition-transform hover:scale-[1.03] sm:text-lg"
                              style={{ backgroundColor: item.signColor, color: item.signText }}
                            >
                              <span>{item.label}</span>
                            </a>
                            {item.copyValue && (
                              <button
                                type="button"
                                aria-label={me.ui.copyEmailAria}
                                onClick={() => copyEmail(item.copyValue!)}
                                className="inline-flex min-h-[48px] items-center rounded-lg border-[3px] border-[#1B1220] bg-[#FFE45C] px-4 py-2 font-baloo text-sm font-extrabold text-[#1B1220] shadow-[3px_3px_0_#FF2E93] transition-transform hover:scale-105"
                              >
                                {me.ui.copyLabel}
                              </button>
                            )}
                          </li>
                        );
                      }

                      return (
                        <li key={item.id} className={`transition-transform duration-200 hover:rotate-0 ${tilt}`}>
                          <a
                            href={href}
                            target="_blank"
                            rel="me noopener noreferrer"
                            className="group inline-flex min-h-[48px] items-center gap-3 rounded-lg border-[3px] border-[#1B1220] px-6 py-2.5 font-baloo text-lg font-extrabold shadow-[4px_4px_0_#F6EBD3] transition-transform hover:scale-[1.04]"
                            style={{ backgroundColor: item.signColor, color: item.signText }}
                          >
                            <span>{item.label}</span>
                            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                              →
                            </span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Decorated Bus driving across */}
                <div aria-hidden="true" className="mt-8 overflow-hidden pt-2">
                  <svg ref={busRef} width="144" height="72" viewBox="0 0 150 76" className="mx-auto">
                    <g stroke="#1B1220" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M24 12 L122 12 L116 20 L30 20 Z" fill="#00A6A6" />
                      <rect x="12" y="20" width="126" height="38" rx="8" fill="#FF8A00" />
                      <rect x="12" y="42" width="126" height="8" fill="#FFE45C" />
                      <rect x="20" y="26" width="20" height="12" rx="2" fill="#52C7FF" />
                      <rect x="46" y="26" width="20" height="12" rx="2" fill="#F6EBD3" />
                      <rect x="72" y="26" width="20" height="12" rx="2" fill="#7BE0B5" />
                      <rect x="98" y="26" width="28" height="12" rx="2" fill="#FF2E93" />
                      <circle cx="38" cy="62" r="10" fill="#1B1220" />
                      <circle cx="38" cy="62" r="4" fill="#FFC800" className="wheel-spin" />
                      <circle cx="112" cy="62" r="10" fill="#1B1220" />
                      <circle cx="112" cy="62" r="4" fill="#FFC800" className="wheel-spin" />
                    </g>
                  </svg>
                </div>
              </div>
            </div>

            <BulbBorder count={20} color="#FFE45C" altColor="#FF2E93" className="mt-2" />
          </div>
        </div>
      </div>
    </section>
  );
}
