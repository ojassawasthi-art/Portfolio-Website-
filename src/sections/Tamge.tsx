import { useState } from 'react';
import { me } from '../content/me';
import { TextSticker } from '../art/Sticker';
import { getSafeHref } from '../lib/safeLinks';
import { emitToast } from '../components/GlobalEffects';
import type { PerfTier } from '../motion/getTier';
import { usePauseOffscreen } from '../motion/usePauseOffscreen';

/**
 * 7.7 TAMGE (Certificates on a patched canvas tote, R17)
 * Colours: denim blue (#3E5C8A), cream canvas (#F6EBD3), red (#E8401C), navy (#17205E), pink (#FF2E93).
 * Composition: large SVG canvas tote bag with embroidered label patches, denim stars with running stitch, beaded heart, enamel pins, safety-pin chain, marker doodle face.
 * Animation signature: STITCH DRAW + glitter-gold 6s shimmer + tap wiggle.
 */
export function Tamge({ tier }: { tier: PerfTier }) {
  const { ref, paused } = usePauseOffscreen(tier);
  const [wiggleId, setWiggleId] = useState<string | null>(null);

  const certs = me.certificates.filter((c) => c.title.trim().length > 0);
  if (certs.length === 0) return null;

  const triggerWiggle = (id: string) => {
    setWiggleId(id);
    window.setTimeout(() => setWiggleId((curr) => (curr === id ? null : curr)), 360);
  };

  const copyCredential = async (val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      emitToast(me.ui.copiedToast);
    } catch {
      emitToast(me.ui.copiedToast);
    }
  };

  return (
    <section
      id="tamge"
      ref={(node) => {
        ref.current = node;
      }}
      className={`section-cv tear-top-b paper-grain relative -mt-4 overflow-hidden bg-[#3E5C8A] px-4 py-16 text-[#F6EBD3] sm:px-8 sm:py-22 ${
        paused ? 'loops-paused' : ''
      }`}
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <TextSticker word={me.stickerWords[1]} shape="plaque" bg="#FFE45C" fg="#1B1220" index={5} tier={tier} />
            <h2
              className="font-bowlby mt-2 uppercase tracking-wide text-[#F6EBD3]"
              style={{
                fontSize: 'clamp(2.4rem, 9vw, 5.5rem)',
                textShadow: '5px 5px 0 #17205E',
              }}
            >
              {me.sectionTitles.tamge}
            </h2>
          </div>
          <TextSticker word={me.stickerWords[21]} shape="oval" bg="#FF2E93" fg="#F6EBD3" index={2} tier={tier} />
        </div>

        {/* Canvas Tote Bag Container (R17) */}
        <div className="relative mx-auto max-w-3xl pt-12">
          {/* Canvas Tote Straps */}
          <svg
            aria-hidden="true"
            viewBox="0 0 420 76"
            className="mx-auto -mb-3 h-16 w-4/5 max-w-md"
          >
            <path
              d="M70 76 C70 10, 175 10, 175 76"
              fill="none"
              stroke="#E9DDC3"
              strokeWidth="22"
              strokeLinecap="round"
            />
            <path
              d="M70 76 C70 10, 175 10, 175 76"
              fill="none"
              stroke="#1B1220"
              strokeWidth="3"
              strokeDasharray="7 5"
            />
            <path
              d="M245 76 C245 10, 350 10, 350 76"
              fill="none"
              stroke="#E9DDC3"
              strokeWidth="22"
              strokeLinecap="round"
            />
            <path
              d="M245 76 C245 10, 350 10, 350 76"
              fill="none"
              stroke="#1B1220"
              strokeWidth="3"
              strokeDasharray="7 5"
            />
          </svg>

          {/* Tote Body */}
          <div className="doodle-box relative rounded-t-2xl rounded-b-[2.5rem] bg-[#F6EBD3] p-6 text-[#1B1220] sm:p-10">
            {/* Top stitched seam */}
            <div
              aria-hidden="true"
              className="mb-6 flex items-center justify-between border-b-2 border-dashed border-[#3E5C8A]/60 pb-4"
            >
              {/* Denim star patch with white running stitch */}
              <svg width="64" height="64" viewBox="0 0 80 80">
                <polygon
                  points="40,6 49,28 73,30 54,46 60,70 40,56 20,70 26,46 7,30 31,28"
                  fill="#3E5C8A"
                  stroke="#1B1220"
                  strokeWidth="2.8"
                />
                <polygon
                  points="40,14 46,30 64,32 50,43 54,60 40,50 26,60 30,43 16,32 34,30"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
              </svg>

              {/* Safety-pin chain + beaded heart + marker doodle face */}
              <svg width="210" height="58" viewBox="0 0 220 60" className="hidden sm:block">
                <g stroke="#1B1220" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  {/* Safety pin chain */}
                  <rect x="8" y="20" width="38" height="12" rx="6" fill="none" stroke="#3E5C8A" strokeWidth="2.5" />
                  <rect x="40" y="24" width="38" height="12" rx="6" fill="none" stroke="#D7A92C" strokeWidth="2.5" />
                  <rect x="72" y="18" width="38" height="12" rx="6" fill="none" stroke="#3E5C8A" strokeWidth="2.5" />
                  {/* Beaded heart */}
                  <path
                    d="M140 46 C126 36, 120 20, 130 14 C136 10, 140 18, 140 20 C140 18, 144 10, 150 14 C160 20, 154 36, 140 46 Z"
                    fill="#FF2E93"
                  />
                  <circle cx="134" cy="22" r="2.2" fill="#FFE45C" stroke="none" />
                  <circle cx="146" cy="22" r="2.2" fill="#FFE45C" stroke="none" />
                  <circle cx="140" cy="34" r="2.2" fill="#F6EBD3" stroke="none" />
                  {/* Marker doodle face */}
                  <circle cx="190" cy="30" r="19" fill="none" stroke="#1B1220" strokeWidth="2.8" />
                  <circle cx="183" cy="26" r="2.5" fill="#1B1220" />
                  <circle cx="197" cy="26" r="2.5" fill="#1B1220" />
                  <path d="M182 35 Q190 42 198 35" fill="none" strokeWidth="2.8" />
                </g>
              </svg>

              {/* Enamel pin badge */}
              <div className="flex h-14 w-14 rotate-6 items-center justify-center rounded-full border-[3px] border-[#1B1220] bg-[#FFC800] shadow-[3px_3px_0_#1B1220]">
                <svg width="32" height="32" viewBox="0 0 100 100">
                  <use href="#st-sparkler" />
                </svg>
              </div>
            </div>

            {/* Three Embroidered Certificate Label Patches */}
            <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {certs.map((cert, idx) => {
                const safeHref = getSafeHref(cert.url);
                const isWiggling = wiggleId === cert.id;
                const tilt = idx === 0 ? '-rotate-2' : idx === 1 ? 'rotate-1' : '-rotate-1';

                return (
                  <li
                    key={cert.id}
                    onClick={() => triggerWiggle(cert.id)}
                    className={`glitter-shimmer relative flex flex-col justify-between rounded-xl border-[3px] border-[#1B1220] p-4 shadow-[5px_5px_0_#1B1220] transition-transform duration-200 ${tilt} ${
                      isWiggling ? 'scale-105 rotate-3' : 'hover:-translate-y-1'
                    }`}
                    style={{
                      backgroundColor: cert.color,
                      color: cert.textColor,
                      outline: '2px dashed rgba(246, 235, 211, 0.85)',
                      outlineOffset: '-7px',
                    }}
                  >
                    <div>
                      <p className="font-baloo text-sm font-extrabold uppercase tracking-wider opacity-90">
                        {cert.issuer}
                      </p>
                      <h3 className="font-baloo mt-1 text-xl font-extrabold leading-tight">
                        {cert.title}
                      </h3>
                      <p className="mt-1 font-mukta text-sm opacity-90">{cert.date}</p>
                    </div>

                    <div className="mt-5">
                      {safeHref ? (
                        <a
                          href={safeHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg border-2 border-[#1B1220] bg-[#FFE45C] px-3 py-2 font-baloo text-sm font-extrabold text-[#1B1220] shadow-[2px_2px_0_#1B1220] transition-transform hover:scale-[1.03]"
                        >
                          {me.ui.viewCertificateLabel} ↗
                        </a>
                      ) : cert.credentialId ? (
                        <div className="space-y-2">
                          <p className="break-all rounded border border-dashed border-[#F6EBD3]/60 bg-[#1B1220]/30 px-2 py-1 font-mukta text-xs font-semibold">
                            {cert.credentialId}
                          </p>
                          <button
                            type="button"
                            aria-label={me.ui.copyCredentialAria}
                            onClick={(e) => {
                              e.stopPropagation();
                              copyCredential(cert.credentialId!);
                            }}
                            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg border-2 border-[#1B1220] bg-[#FFE45C] px-3 py-2 font-baloo text-sm font-extrabold text-[#1B1220] shadow-[2px_2px_0_#1B1220] transition-transform hover:scale-[1.03]"
                          >
                            {me.ui.copyLabel}
                          </button>
                        </div>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ul>

            {/* Bottom denim star patch */}
            <div aria-hidden="true" className="mt-6 flex items-center justify-end gap-3">
              <svg width="46" height="46" viewBox="0 0 80 80" className="-rotate-12">
                <polygon
                  points="40,6 49,28 73,30 54,46 60,70 40,56 20,70 26,46 7,30 31,28"
                  fill="#17205E"
                  stroke="#1B1220"
                  strokeWidth="2.8"
                />
                <polygon
                  points="40,14 46,30 64,32 50,43 54,60 40,50 26,60 30,43 16,32 34,30"
                  fill="none"
                  stroke="#FFE45C"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
