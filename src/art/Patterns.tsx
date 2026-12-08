import type { ReactNode } from 'react';

/**
 * R7: 12 original mandala tiles in different colour sets for diamond grids, cards, and frames.
 */
export const MANDALA_PALETTES = [
  { bg: '#FF2E93', outer: '#FFC800', mid: '#17205E', core: '#F6EBD3' },
  { bg: '#00A6A6', outer: '#FFE45C', mid: '#7A1534', core: '#FF8A00' },
  { bg: '#17205E', outer: '#52C7FF', mid: '#FF2E93', core: '#FFE45C' },
  { bg: '#D2551B', outer: '#F6EBD3', mid: '#1D5C45', core: '#FFC800' },
  { bg: '#5B2EFF', outer: '#B6FF3B', mid: '#FF2E93', core: '#F6EBD3' },
  { bg: '#1D5C45', outer: '#7BE0B5', mid: '#FFC800', core: '#E8401C' },
  { bg: '#7A1534', outer: '#FFC800', mid: '#52C7FF', core: '#F6EBD3' },
  { bg: '#3E5C8A', outer: '#FFE45C', mid: '#E8401C', core: '#7BE0B5' },
  { bg: '#C2185B', outer: '#7BE0B5', mid: '#17205E', core: '#FFC800' },
  { bg: '#FF8A00', outer: '#17205E', mid: '#F6EBD3', core: '#FF2E93' },
  { bg: '#1F3BCC', outer: '#FFC800', mid: '#7BE0B5', core: '#FF2E93' },
  { bg: '#43B02A', outer: '#FFE45C', mid: '#7A1534', core: '#F6EBD3' },
] as const;

export function MandalaTile({ index, className = 'w-16 h-16' }: { index: number; className?: string }) {
  const p = MANDALA_PALETTES[index % MANDALA_PALETTES.length];
  const variant = index % 4;
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
      <polygon points="40,3 77,40 40,77 3,40" fill={p.bg} stroke="#1B1220" strokeWidth="2.2" />
      <polygon points="40,10 70,40 40,70 10,40" fill="none" stroke={p.outer} strokeWidth="1.6" strokeDasharray="3 3" />
      {variant === 0 && (
        <>
          <circle cx="40" cy="40" r="19" fill={p.outer} stroke="#1B1220" strokeWidth="1.6" />
          <polygon points="40,22 46,34 58,40 46,46 40,58 34,46 22,40 34,34" fill={p.mid} />
        </>
      )}
      {variant === 1 && (
        <>
          <polygon points="40,18 62,40 40,62 18,40" fill={p.mid} stroke="#1B1220" strokeWidth="1.6" />
          <circle cx="40" cy="24" r="5" fill={p.outer} />
          <circle cx="56" cy="40" r="5" fill={p.outer} />
          <circle cx="40" cy="56" r="5" fill={p.outer} />
          <circle cx="24" cy="40" r="5" fill={p.outer} />
        </>
      )}
      {variant === 2 && (
        <>
          <circle cx="40" cy="40" r="20" fill={p.mid} stroke="#1B1220" strokeWidth="1.6" />
          <circle cx="40" cy="40" r="13" fill="none" stroke={p.outer} strokeWidth="3" strokeDasharray="4 4" />
        </>
      )}
      {variant === 3 && (
        <>
          <rect x="25" y="25" width="30" height="30" rx="5" fill={p.outer} stroke="#1B1220" strokeWidth="1.6" />
          <rect x="30" y="30" width="20" height="20" transform="rotate(45 40 40)" fill={p.mid} />
        </>
      )}
      <circle cx="40" cy="40" r="6" fill={p.core} stroke="#1B1220" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * R8: 6 original arched textile pattern frames (for Kitaabein alcoves and decorative edges).
 */
export function ArchTextileFrame({
  variant,
  className = '',
  children,
}: {
  variant: number;
  className?: string;
  children?: ReactNode;
}) {
  const styles = [
    { outer: '#00A6A6', inner: '#F6EBD3', pattern: '#FFC800', trim: '#7A1534' },
    { outer: '#17205E', inner: '#F6EBD3', pattern: '#FF8A00', trim: '#52C7FF' },
    { outer: '#7A1534', inner: '#F6EBD3', pattern: '#7BE0B5', trim: '#FFC800' },
    { outer: '#1D5C45', inner: '#F6EBD3', pattern: '#FF2E93', trim: '#FFE45C' },
    { outer: '#D2551B', inner: '#F6EBD3', pattern: '#17205E', trim: '#D7A92C' },
    { outer: '#3E5C8A', inner: '#F6EBD3', pattern: '#FF8A00', trim: '#FFE45C' },
  ];
  const s = styles[variant % styles.length];

  return (
    <div
      className={`relative overflow-hidden rounded-t-[999px] rounded-b-xl border-[3px] border-[#1B1220] p-3 shadow-[6px_6px_0_#1B1220] ${className}`}
      style={{ backgroundColor: s.outer }}
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
        viewBox="0 0 200 260"
        preserveAspectRatio="none"
      >
        <pattern id={`arch-pat-${variant}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M12 2 L22 12 L12 22 L2 12 Z" fill="none" stroke={s.pattern} strokeWidth="2" />
          <circle cx="12" cy="12" r="3" fill={s.trim} />
        </pattern>
        <rect width="200" height="260" fill={`url(#arch-pat-${variant})`} />
      </svg>
      <div
        className="relative z-10 rounded-t-[999px] rounded-b-lg border-2 border-[#1B1220] p-5"
        style={{ backgroundColor: s.inner }}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * R6 & R15: Chasing bulb-dot border strip.
 */
export function BulbBorder({
  count = 18,
  color = '#FFE45C',
  altColor = '#FFC800',
  className = '',
}: {
  count?: number;
  color?: string;
  altColor?: string;
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={`flex items-center justify-between gap-1.5 ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full border border-[#1B1220] ${
            i % 2 === 0 ? 'bulb-dot' : 'bulb-dot-alt'
          }`}
          style={{ backgroundColor: i % 2 === 0 ? color : altColor }}
        />
      ))}
    </div>
  );
}

/**
 * R11: Scalloped horizontal border strip.
 */
export function ScallopBorder({
  fill = '#FFC800',
  stroke = '#1B1220',
  className = '',
}: {
  fill?: string;
  stroke?: string;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 24"
      preserveAspectRatio="none"
      className={`h-5 w-full ${className}`}
    >
      <path
        d="M0 0 H600 V12 Q585 24 570 12 Q555 24 540 12 Q525 24 510 12 Q495 24 480 12 Q465 24 450 12 Q435 24 420 12 Q405 24 390 12 Q375 24 360 12 Q345 24 330 12 Q315 24 300 12 Q285 24 270 12 Q255 24 240 12 Q225 24 210 12 Q195 24 180 12 Q165 24 150 12 Q135 24 120 12 Q105 24 90 12 Q75 24 60 12 Q45 24 30 12 Q15 24 0 12 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.5"
      />
    </svg>
  );
}

/**
 * R3, R5, R10: Abstract newsprint squiggle columns (ZERO letters, ZERO foreign script).
 */
export function NewsprintSquiggles({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full opacity-20 ${className}`}
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMid slice"
    >
      <g stroke="#1B1220" strokeWidth="1.6" strokeLinecap="round" fill="none">
        {[18, 32, 46, 60, 74, 96, 110, 124, 138, 152].map((y, idx) => (
          <path
            key={`l-${y}`}
            d={`M16 ${y} q10 -3 20 0 t20 0 t20 0 t${idx % 2 === 0 ? 18 : 8} 0`}
          />
        ))}
        {[18, 32, 46, 60, 74, 96, 110, 124, 138, 152].map((y, idx) => (
          <path
            key={`c-${y}`}
            d={`M116 ${y} q10 3 20 0 t20 0 t20 0 t${idx % 2 === 1 ? 18 : 10} 0`}
          />
        ))}
        {[18, 32, 46, 60, 74, 96, 110, 124, 138, 152].map((y, idx) => (
          <path
            key={`r-${y}`}
            d={`M216 ${y} q10 -3 20 0 t20 0 t20 0 t${idx % 2 === 0 ? 16 : 6} 0`}
          />
        ))}
        <line x1="104" y1="12" x2="104" y2="168" strokeDasharray="3 4" />
        <line x1="204" y1="12" x2="204" y2="168" strokeDasharray="3 4" />
      </g>
    </svg>
  );
}
