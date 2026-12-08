import { useState } from 'react';
import { me } from '../content/me';
import { stableRotation } from '../art/Sticker';
import type { PerfTier } from '../motion/getTier';
import { usePauseOffscreen } from '../motion/usePauseOffscreen';

const STICKER_STYLES = [
  { bg: '#FF2E93', fg: '#F6EBD3', shape: 'rounded-full' },
  { bg: '#00A6A6', fg: '#F6EBD3', shape: 'rounded-2xl' },
  { bg: '#17205E', fg: '#FFE45C', shape: 'rounded-sm' },
  { bg: '#FF8A00', fg: '#1B1220', shape: 'rounded-t-3xl rounded-b-lg' },
  { bg: '#7BE0B5', fg: '#1B1220', shape: 'rounded-xl' },
  { bg: '#7A1534', fg: '#F6EBD3', shape: 'rounded-full' },
  { bg: '#52C7FF', fg: '#1B1220', shape: 'rounded-2xl' },
  { bg: '#E8401C', fg: '#F6EBD3', shape: 'rounded-lg' },
  { bg: '#1D5C45', fg: '#FFE45C', shape: 'rounded-3xl' },
  { bg: '#1F3BCC', fg: '#F6EBD3', shape: 'rounded-xl' },
];

/**
 * 7.9 JO PASAND HAI (Interests & Languages sticker sheet, R1 + R2 + R3 + R14)
 * Colours: lemon field (#FFE45C), pop stickers, ink (#1B1220).
 * Every interest is a keyboard-focusable <button> die-cut sticker that peels off and drops into a paper tag, snapping back like a magnet.
 * Languages appear as two vintage ticket-stub stickers 'English' and 'French'.
 * Animation signature: PEEL AND MAGNET.
 */
export function Pasand({ tier }: { tier: PerfTier }) {
  const { ref, paused } = usePauseOffscreen(tier);
  const [peeled, setPeeled] = useState<string | null>(null);

  const interests = me.interests.filter((item) => item.trim().length > 0);
  const languages = me.languages.filter((lang) => lang.name.trim().length > 0);

  if (interests.length === 0 && languages.length === 0) return null;

  return (
    <section
      id="pasand"
      ref={(node) => {
        ref.current = node;
      }}
      className={`section-cv tear-top-c paper-grain relative -mt-4 overflow-hidden bg-[#FFE45C] px-4 py-16 text-[#1B1220] sm:px-8 sm:py-22 ${
        paused ? 'loops-paused' : ''
      }`}
    >
      <div className="mx-auto max-w-5xl">
        {/* Stitched sticker-sheet card */}
        <div
          className="doodle-box relative rounded-3xl bg-[#FFF1A6] p-6 sm:p-10"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(27,18,32,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(27,18,32,0.08) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        >
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <h2
              className="font-bowlby uppercase tracking-wide text-[#17205E]"
              style={{
                fontSize: 'clamp(2.2rem, 8.5vw, 5.2rem)',
                textShadow: '4px 4px 0 #FF2E93',
              }}
            >
              {me.sectionTitles.pasand}
            </h2>

            {/* Peeled paper tag drop tray */}
            <div
              aria-live="polite"
              className="min-h-[48px] min-w-[200px] rounded-xl border-2 border-dashed border-[#1B1220] bg-[#F6EBD3] px-4 py-2 font-caveat text-2xl text-[#7A1534] shadow-[3px_3px_0_#1B1220]"
            >
              {peeled ?? me.stickerWords[16]}
            </div>
          </div>

          {/* Interactive Interest Die-Cut Stickers */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
            {interests.map((word, idx) => {
              const st = STICKER_STYLES[idx % STICKER_STYLES.length];
              const rot = stableRotation(idx + 2);
              const isPeeled = peeled === word;

              return (
                <button
                  key={word}
                  type="button"
                  aria-pressed={isPeeled}
                  onClick={() => setPeeled((curr) => (curr === word ? null : word))}
                  className={`sticker-card sticker-peel min-h-[48px] px-5 py-3 font-baloo text-base font-extrabold transition-transform duration-200 sm:text-lg ${st.shape}`}
                  style={{
                    backgroundColor: st.bg,
                    color: st.fg,
                    transform: isPeeled
                      ? `translateY(-10px) rotate(${rot * -1.4}deg) scale(1.08)`
                      : `rotate(${rot}deg)`,
                  }}
                >
                  {word}
                </button>
              );
            })}
          </div>

          {/* Vintage R3 Ticket-Stub Stickers for Languages */}
          {languages.length > 0 && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-5 border-t-2 border-dashed border-[#1B1220]/30 pt-8">
              {languages.map((lang, idx) => (
                <div
                  key={lang.name}
                  className="doodle-box-sm relative flex items-center gap-4 rounded-xl bg-[#F6EBD3] px-5 py-3 text-[#1B1220]"
                  style={{ transform: `rotate(${idx === 0 ? -2.5 : 2.5}deg)` }}
                >
                  <span
                    aria-hidden="true"
                    className="h-8 w-1.5 rounded-full border border-[#1B1220]"
                    style={{ backgroundColor: idx === 0 ? '#FF2E93' : '#00A6A6' }}
                  />
                  <div>
                    <p className="font-baloo text-lg font-extrabold leading-tight text-[#17205E]">
                      {lang.name}
                    </p>
                    <p className="font-mukta text-xs font-semibold text-[#1B1220]/80">
                      {lang.level}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
