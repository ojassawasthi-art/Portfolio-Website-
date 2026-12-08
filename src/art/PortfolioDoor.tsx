import { me } from '../content/me';
import { getSafeHref } from '../lib/safeLinks';

interface PortfolioDoorProps {
  variant?: 'bus' | 'sign' | 'text';
  className?: string;
}

/**
 * Reusable <PortfolioDoor> component (Section 9).
 * Appears in exactly 4 places: (1) Hero, (2) Bubble W7, (3) Raaste signpost, (4) Footer text link.
 * Always validates URL through getSafeHref and renders target="_blank" rel="me noopener".
 */
export function PortfolioDoor({ variant = 'bus', className = '' }: PortfolioDoorProps) {
  const href = getSafeHref(me.portfolio.url);
  if (!href) return null;

  if (variant === 'text') {
    return (
      <a
        href={href}
        target="_blank"
        rel="me noopener"
        className={`inline-flex min-h-[44px] items-center gap-1.5 font-baloo text-base font-extrabold text-[#17205E] underline decoration-[#FF2E93] decoration-2 underline-offset-4 transition-transform hover:-translate-y-0.5 ${className}`}
      >
        <span>{me.portfolio.label}</span>
        <span aria-hidden="true">↗</span>
      </a>
    );
  }

  if (variant === 'sign') {
    return (
      <a
        href={href}
        target="_blank"
        rel="me noopener"
        className={`group inline-flex min-h-[48px] items-center gap-3 rounded-lg border-[3px] border-[#1B1220] bg-[#FFC800] px-5 py-2.5 font-baloo text-lg font-extrabold text-[#1B1220] shadow-[4px_4px_0_#1B1220] transition-transform duration-200 hover:-rotate-2 hover:scale-[1.03] ${className}`}
      >
        <svg width="34" height="24" viewBox="0 0 68 44" aria-hidden="true" className="shrink-0">
          <rect x="4" y="6" width="58" height="26" rx="6" fill="#FF2E93" stroke="#1B1220" strokeWidth="3" />
          <rect x="10" y="11" width="12" height="9" rx="2" fill="#52C7FF" stroke="#1B1220" strokeWidth="2" />
          <rect x="26" y="11" width="12" height="9" rx="2" fill="#FFE45C" stroke="#1B1220" strokeWidth="2" />
          <rect x="42" y="11" width="14" height="9" rx="2" fill="#7BE0B5" stroke="#1B1220" strokeWidth="2" />
          <circle cx="18" cy="34" r="6" fill="#1B1220" />
          <circle cx="18" cy="34" r="2.5" fill="#FFC800" className="wheel-spin" />
          <circle cx="50" cy="34" r="6" fill="#1B1220" />
          <circle cx="50" cy="34" r="2.5" fill="#FFC800" className="wheel-spin" />
        </svg>
        <span>{me.portfolio.label}</span>
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
          →
        </span>
      </a>
    );
  }

  // Default: decorated bus sticker with spinning wheels
  return (
    <a
      href={href}
      target="_blank"
      rel="me noopener"
      className={`sticker-card sticker-peel group inline-flex min-h-[48px] items-center gap-3 rounded-2xl bg-[#FFC800] px-4 py-2 text-[#1B1220] transition-transform duration-200 hover:-translate-y-1 hover:rotate-1 ${className}`}
    >
      <svg width="64" height="42" viewBox="0 0 96 62" aria-hidden="true" className="shrink-0">
        <g stroke="#1B1220" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Roof luggage rail */}
          <path d="M18 10 L76 10 L72 16 L22 16 Z" fill="#00A6A6" />
          {/* Bus body */}
          <rect x="8" y="16" width="80" height="32" rx="7" fill="#FF2E93" />
          {/* Stripe */}
          <rect x="8" y="34" width="80" height="7" fill="#FFE45C" />
          {/* Windows */}
          <rect x="14" y="21" width="14" height="10" rx="2" fill="#52C7FF" />
          <rect x="32" y="21" width="14" height="10" rx="2" fill="#F6EBD3" />
          <rect x="50" y="21" width="14" height="10" rx="2" fill="#7BE0B5" />
          <rect x="68" y="21" width="15" height="10" rx="2" fill="#FFE45C" />
          {/* Headlight */}
          <circle cx="86" cy="42" r="3" fill="#FFE45C" />
          {/* Spinning wheels */}
          <g className="wheel-spin">
            <circle cx="24" cy="50" r="8" fill="#1B1220" />
            <circle cx="24" cy="50" r="4" fill="#FFC800" />
            <line x1="24" y1="46" x2="24" y2="54" stroke="#1B1220" strokeWidth="1.5" />
            <line x1="20" y1="50" x2="28" y2="50" stroke="#1B1220" strokeWidth="1.5" />
          </g>
          <g className="wheel-spin">
            <circle cx="70" cy="50" r="8" fill="#1B1220" />
            <circle cx="70" cy="50" r="4" fill="#FFC800" />
            <line x1="70" y1="46" x2="70" y2="54" stroke="#1B1220" strokeWidth="1.5" />
            <line x1="66" y1="50" x2="74" y2="50" stroke="#1B1220" strokeWidth="1.5" />
          </g>
        </g>
      </svg>
      <span className="flex flex-col text-left leading-tight">
        <span className="font-baloo text-base font-extrabold text-[#1B1220]">
          {me.portfolio.label}
        </span>
      </span>
      <span aria-hidden="true" className="font-baloo text-lg font-extrabold text-[#7A1534] transition-transform group-hover:translate-x-1">
        ↗
      </span>
    </a>
  );
}
