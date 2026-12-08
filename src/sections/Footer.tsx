import { useEffect, useState } from 'react';
import { me } from '../content/me';
import { NewsprintSquiggles } from '../art/Patterns';
import { PortfolioDoor } from '../art/PortfolioDoor';
import { DieCutSticker } from '../art/Sticker';
import { scrollToTarget } from '../motion/useLenisScroll';
import type { PerfTier } from '../motion/getTier';

function formatLucknowTime(): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return '';
  }
}

/**
 * 7.12 FOOTER (Torn cream newsprint sticker-wall base)
 * Live Lucknow IST clock, 'No cookies. No tracking.', PortfolioDoor text link (#4), and rickshaw back-to-top zoom button.
 */
export function Footer({ tier }: { tier: PerfTier }) {
  const [istTime, setIstTime] = useState<string>('');
  const [zooming, setZooming] = useState(false);

  useEffect(() => {
    setIstTime(formatLucknowTime());
    const id = window.setInterval(() => {
      setIstTime(formatLucknowTime());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleBackToTop = () => {
    setZooming(true);
    scrollToTarget(0);
    window.setTimeout(() => setZooming(false), 650);
  };

  return (
    <footer className="tear-top-c paper-grain relative -mt-4 overflow-hidden bg-[#E9DDC3] px-4 pt-14 pb-20 text-[#1B1220] sm:px-8">
      <NewsprintSquiggles />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex flex-col items-center gap-1 text-center sm:items-start sm:text-left">
          <p className="font-baloo text-lg font-extrabold text-[#17205E]">
            {me.name} · {me.location}
          </p>
          <p className="font-mukta text-sm font-semibold tabular-nums text-[#1B1220]">
            {me.ui.lucknowTimeLabel} {istTime ? `· ${istTime} IST` : ''}
          </p>
          <p className="font-mukta text-sm font-semibold text-[#7A1534]">
            {me.footerNote}
          </p>
        </div>

        {/* Small decorative pop stickers */}
        <div aria-hidden="true" className="hidden items-center gap-3 md:flex">
          <DieCutSticker symbol="kulhad" size={44} index={1} tier={tier} draggable={false} peel={false} />
          <DieCutSticker symbol="marigold" size={42} index={4} tier={tier} draggable={false} peel={false} />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5">
          {/* PortfolioDoor placement #4 (footer text link) */}
          <PortfolioDoor variant="text" />

          {/* Tiny auto-rickshaw back-to-top button */}
          <button
            type="button"
            aria-label={me.ui.backToTopAria}
            onClick={handleBackToTop}
            className={`sticker-card inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-[#FFE45C] px-4 py-2 font-baloo text-sm font-extrabold text-[#1B1220] transition-transform duration-300 hover:-translate-y-1 ${
              zooming ? '-translate-y-6 scale-110' : ''
            }`}
          >
            <svg width="34" height="34" viewBox="0 0 100 100" aria-hidden="true">
              <use href="#st-autorickshaw" />
            </svg>
            <span>{me.ui.backToTopLabel} ↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
