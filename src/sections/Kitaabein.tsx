import { useState } from 'react';
import { me, type BookItem } from '../content/me';
import { ArchTextileFrame, MandalaTile } from '../art/Patterns';
import { TextSticker } from '../art/Sticker';
import { getSafeHref } from '../lib/safeLinks';
import type { PerfTier } from '../motion/getTier';
import { usePauseOffscreen } from '../motion/usePauseOffscreen';

function BookCard({ book, index, tier }: { book: BookItem; index: number; tier: PerfTier }) {
  const [opened, setOpened] = useState(false);

  const primaryOverride = getSafeHref(book.buyUrl);
  const resolvedLinks =
    primaryOverride && book.links.length === 1
      ? [{ label: book.links[0].label, url: primaryOverride }]
      : book.links
          .map((l) => ({ label: l.label, url: getSafeHref(l.url) }))
          .filter((l): l is { label: string; url: string } => Boolean(l.url));

  return (
    <ArchTextileFrame variant={index} className="h-full">
      <div className="flex h-full flex-col items-center text-center">
        {/* 3D Pop-up Book Cover Stage */}
        <div
          className="book-stage relative my-3 w-full max-w-[230px]"
          data-open={opened ? 'true' : 'false'}
        >
          {/* Underlying open page */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-r-xl border-2 border-[#1B1220] bg-[#F6EBD3] p-4 shadow-[4px_5px_0_#1B1220]"
          >
            <div className="flex h-full flex-col justify-between border-l-2 border-dashed border-[#1B1220]/30 pl-3 text-left">
              <span className="font-caveat text-lg text-[#7A1534]">{me.stickerWords[9]}</span>
              <div className="space-y-2 opacity-30">
                <div className="h-1.5 w-full rounded bg-[#1B1220]" />
                <div className="h-1.5 w-5/6 rounded bg-[#1B1220]" />
                <div className="h-1.5 w-4/6 rounded bg-[#1B1220]" />
                <div className="h-1.5 w-full rounded bg-[#1B1220]" />
              </div>
              <span className="font-baloo text-xs font-extrabold text-[#17205E]">{me.name}</span>
            </div>
          </div>

          {/* Interactive painted cover that flips on tap or hover */}
          <button
            type="button"
            onClick={() => setOpened((v) => !v)}
            aria-expanded={opened}
            className="book-cover-3d sticker-peel relative z-10 flex min-h-[260px] w-full flex-col justify-between rounded-r-xl border-[3px] border-[#1B1220] p-5 text-left shadow-[5px_6px_0_#1B1220]"
            style={{ backgroundColor: book.palette.cover, color: book.palette.ink }}
          >
            {/* Bookmark ribbon */}
            <span
              aria-hidden="true"
              className="absolute -top-2 right-5 h-10 w-5 rounded-b-sm border-2 border-[#1B1220]"
              style={{ backgroundColor: book.palette.accent }}
            />

            <div className="flex items-center justify-between">
              <MandalaTile index={index + 3} className="h-10 w-10" />
              {book.releaseDate && (
                <span className="font-mukta text-xs font-semibold opacity-90">
                  {book.releaseDate}
                </span>
              )}
            </div>

            <div className="my-3">
              <h3 className="font-shrikhand text-xl leading-snug sm:text-2xl">{book.title}</h3>
            </div>

            <div className="flex items-center justify-between border-t border-dashed border-current/40 pt-2">
              <span className="font-baloo text-xs font-extrabold tracking-wide">{me.name}</span>
              <span aria-hidden="true" className="font-caveat text-base" style={{ color: book.palette.accent }}>
                {me.stickerWords[9]}
              </span>
            </div>
          </button>
        </div>

        {/* Real-text description & metadata */}
        <p className="mt-3 font-mukta text-sm font-semibold text-[#7A1534]">
          {book.platform}
          {book.releaseDate ? ` · ${book.releaseDate}` : ''}
        </p>

        <p className="mt-2 flex-1 font-mukta text-base leading-relaxed text-[#1B1220]">
          {book.description}
        </p>

        {/* Round seal buy buttons */}
        {resolvedLinks.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            {resolvedLinks.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`sticker-card inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#FFC800] px-5 py-2 font-baloo text-sm font-extrabold text-[#1B1220] transition-transform duration-150 hover:scale-105 hover:-rotate-3 ${
                  tier !== 'static' ? 'glitter-shimmer' : ''
                }`}
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        )}
      </div>
    </ArchTextileFrame>
  );
}

/**
 * 7.6 KITAABEIN (Books)
 * Colours: burnt orange poster (#D2551B), gold (#D7A92C), cream (#F6EBD3), deep teal (#00A6A6).
 * Composition: R19 warm orange poster stall framed by R8 textile-patterned arched alcoves, table lamp, flower vase, falling pages.
 * Animation signature: POP-UP BOOK (3D rotateY cover flip & corner peel).
 */
export function Kitaabein({ tier }: { tier: PerfTier }) {
  const { ref, paused } = usePauseOffscreen(tier);
  const books = me.books.filter((b) => b.title.trim().length > 0);
  if (books.length === 0) return null;

  return (
    <section
      id="kitaabein"
      ref={(node) => {
        ref.current = node;
      }}
      className={`section-cv tear-top-a paper-grain relative -mt-4 overflow-hidden bg-[#D2551B] px-4 py-16 text-[#F6EBD3] sm:px-8 sm:py-22 ${
        paused ? 'loops-paused' : ''
      }`}
    >
      <div className="mx-auto max-w-5xl">
        {/* R19 single-colour poster block with textile-tile border */}
        <div className="doodle-box relative rounded-3xl bg-[#B84312] p-5 sm:p-8">
          <div aria-hidden="true" className="mb-5 flex items-center justify-between gap-2 overflow-hidden">
            {[2, 3, 4, 5, 6, 7].map((tileIdx) => (
              <MandalaTile key={tileIdx} index={tileIdx} className="h-10 w-10 shrink-0 sm:h-12 sm:w-12" />
            ))}
          </div>

          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <TextSticker word={me.stickerWords[9]} shape="ribbon" bg="#FFC800" fg="#1B1220" index={1} tier={tier} />
              <h2
                className="font-bowlby mt-2 uppercase tracking-wide text-[#F6EBD3]"
                style={{
                  fontSize: 'clamp(2.4rem, 9vw, 5.5rem)',
                  textShadow: '5px 5px 0 #1B1220',
                }}
              >
                {me.sectionTitles.kitaabein}
              </h2>
            </div>

            {/* Table lamp + vase of flowers + falling pages (NO gramophone here) */}
            <svg width="160" height="96" viewBox="0 0 180 110" aria-hidden="true" className="shrink-0">
              <g stroke="#1B1220" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                {/* Table lamp */}
                <polygon points="24,22 66,22 76,50 14,50" fill="#FFE45C" />
                <line x1="45" y1="50" x2="45" y2="86" stroke="#1B1220" strokeWidth="4" />
                <ellipse cx="45" cy="90" rx="18" ry="6" fill="#00A6A6" />
                {/* Falling pages */}
                <rect x="86" y="18" width="22" height="16" transform="rotate(-18 97 26)" fill="#F6EBD3" />
                <rect x="94" y="42" width="22" height="16" transform="rotate(14 105 50)" fill="#F6EBD3" />
                {/* Vase with flowers */}
                <path d="M134 56 L158 56 L164 92 L128 92 Z" fill="#00A6A6" />
                <line x1="142" y1="56" x2="136" y2="30" stroke="#43B02A" strokeWidth="3" />
                <line x1="150" y1="56" x2="158" y2="28" stroke="#43B02A" strokeWidth="3" />
                <circle cx="136" cy="26" r="8" fill="#FF2E93" />
                <circle cx="158" cy="24" r="8" fill="#FFC800" />
              </g>
            </svg>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {books.map((book, idx) => (
              <BookCard key={book.id} book={book} index={idx} tier={tier} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
