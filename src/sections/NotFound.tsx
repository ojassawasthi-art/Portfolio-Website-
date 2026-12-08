import { me } from '../content/me';
import { GossipCharacter } from '../art/GossipCast';
import { TextSticker } from '../art/Sticker';

/**
 * Section 9: 404 page — a doodle character at a closed shop shutter with a 'Take 2' sticker and a link home.
 */
export function NotFound() {
  return (
    <main className="paper-grain flex min-h-screen flex-col items-center justify-center bg-[#17205E] px-4 py-16 text-center text-[#F6EBD3]">
      <div className="doodle-box relative max-w-md rounded-3xl bg-[#F6EBD3] p-8 text-[#1B1220]">
        <div className="mb-4 flex justify-center">
          <TextSticker word={me.stickerWords[8]} shape="ribbon" bg="#FF2E93" fg="#F6EBD3" index={1} tier="static" />
        </div>

        {/* Closed shop shutter + peeking doodle character */}
        <div className="relative mx-auto flex items-end justify-center gap-3 py-4" aria-hidden="true">
          <svg width="160" height="126" viewBox="0 0 180 140">
            <g stroke="#1B1220" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <rect x="14" y="14" width="152" height="106" rx="6" fill="#3E5C8A" />
              {[34, 54, 74, 94, 110].map((y) => (
                <line key={y} x1="14" y1={y} x2="166" y2={y} />
              ))}
              <rect x="78" y="106" width="24" height="22" rx="4" fill="#FFC800" />
            </g>
          </svg>
          <GossipCharacter index={0} mood="gasp" facing="left" size={86} />
        </div>

        <h1 className="font-bowlby mt-2 text-5xl text-[#17205E]">{me.ui.notFoundTitle}</h1>

        <a
          href="/"
          className="sticker-card sticker-peel mt-6 inline-flex min-h-[48px] items-center justify-center rounded-2xl bg-[#FFE45C] px-6 py-3 font-baloo text-lg font-extrabold text-[#1B1220] transition-transform hover:scale-105"
        >
          ← {me.ui.notFoundHome}
        </a>
      </div>
    </main>
  );
}
