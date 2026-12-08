import { useEffect, useRef, useState } from 'react';
import { me } from '../content/me';
import { scrollToTarget } from '../motion/useLenisScroll';

const BOARD_COLORS = [
  { bg: '#FF2E93', fg: '#F6EBD3' },
  { bg: '#FFC800', fg: '#1B1220' },
  { bg: '#52C7FF', fg: '#1B1220' },
  { bg: '#00A6A6', fg: '#F6EBD3' },
  { bg: '#FF8A00', fg: '#1B1220' },
  { bg: '#7BE0B5', fg: '#1B1220' },
  { bg: '#B6FF3B', fg: '#1B1220' },
  { bg: '#9B6BFF', fg: '#F6EBD3' },
  { bg: '#FFE45C', fg: '#1B1220' },
  { bg: '#E8401C', fg: '#F6EBD3' },
  { bg: '#F6EBD3', fg: '#1B1220' },
];

/**
 * Fixed chai-glass sticker button opening a full-screen 'bus destination board' navigation overlay
 * with keyboard focus trap and Escape close (Section 9).
 */
export function DestinationBoard() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], [tabindex]:not([tabindex="-1"])',
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const handleJump = (id: string) => {
    setOpen(false);
    scrollToTarget(`#${id}`);
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label={me.ui.openNavAria}
        aria-expanded={open}
        aria-controls="destination-board-dialog"
        onClick={() => setOpen(true)}
        className="safe-bottom-right sticker-card sticker-peel fixed z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#FFE45C] text-[#1B1220] transition-transform duration-200 hover:scale-105 hover:-rotate-6"
      >
        <svg width="34" height="34" viewBox="0 0 100 100" aria-hidden="true">
          <use href="#st-chai-glass" />
        </svg>
      </button>

      {open && (
        <div
          id="destination-board-dialog"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={me.ui.openNavAria}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B1220]/95 p-4 backdrop-blur-xs"
        >
          <div className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-y-auto rounded-2xl border-4 border-[#FFC800] bg-[#1B1220] p-6 shadow-[8px_8px_0_#FF2E93]">
            <div className="mb-5 flex items-center justify-between gap-4 border-b-2 border-dashed border-[#FFC800]/50 pb-4">
              <div className="flex items-center gap-3">
                <svg width="36" height="36" viewBox="0 0 100 100" aria-hidden="true">
                  <use href="#st-autorickshaw" />
                </svg>
                <span className="font-bowlby text-xl tracking-wide text-[#FFE45C] sm:text-2xl">
                  {me.name}
                </span>
              </div>
              <button
                ref={closeRef}
                type="button"
                aria-label={me.ui.closeNavAria}
                onClick={() => {
                  setOpen(false);
                  triggerRef.current?.focus();
                }}
                className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#1B1220] bg-[#FF2E93] font-baloo text-xl font-extrabold text-[#F6EBD3] transition-transform hover:scale-105"
              >
                ×
              </button>
            </div>

            <nav aria-label={me.ui.openNavAria}>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {me.navSections.map((item, idx) => {
                  const style = BOARD_COLORS[idx % BOARD_COLORS.length];
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleJump(item.id);
                        }}
                        className="flex min-h-[48px] items-center justify-between rounded-lg border-2 border-[#1B1220] px-4 py-2.5 font-baloo text-lg font-extrabold shadow-[3px_3px_0_#F6EBD3] transition-transform duration-150 hover:-translate-y-0.5 hover:rotate-1"
                        style={{ backgroundColor: style.bg, color: style.fg }}
                      >
                        <span>{item.label}</span>
                        <span aria-hidden="true">→</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
