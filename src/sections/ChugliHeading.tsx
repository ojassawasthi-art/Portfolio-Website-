import { me } from '../content/me';
import { GossipCharacter, RooftopCharpaiScene } from '../art/GossipCast';
import { NewsprintSquiggles } from '../art/Patterns';
import { TextSticker } from '../art/Sticker';
import type { PerfTier } from '../motion/getTier';
import { usePauseOffscreen } from '../motion/usePauseOffscreen';

const WORDS_OFFSETS = [
  { text: 'Aao', rotate: -4, scale: 'text-5xl sm:text-7xl md:text-8xl', y: '-translate-y-1' },
  { text: 'Chugli', rotate: 2.5, scale: 'text-6xl sm:text-8xl md:text-9xl', y: 'translate-y-1' },
  { text: 'Karein', rotate: -2, scale: 'text-5xl sm:text-7xl md:text-8xl', y: '-translate-y-0.5' },
];

/**
 * 7.2 'AAO CHUGLI KAREIN' HEADING AND CAST
 * Colours: berry maroon field (#7A1534), white letters with navy offset shadow (#17205E), turmeric (#FFC800), sky (#52C7FF).
 * Composition: R20 + R4 torn newsprint rooftop at dusk.
 * Animation signature: WHISPER (characters lean in, bouncy per-word baselines, hand-cupped whispers).
 */
export function ChugliHeading({ tier }: { tier: PerfTier }) {
  const { ref, paused } = usePauseOffscreen(tier);

  return (
    <section
      id="chugli"
      ref={(node) => {
        ref.current = node;
      }}
      className={`tear-top-a paper-grain relative -mt-4 overflow-hidden bg-[#7A1534] px-4 pt-16 pb-12 text-[#F6EBD3] sm:px-8 ${
        paused ? 'loops-paused' : ''
      }`}
    >
      <div className="mx-auto max-w-5xl">
        {/* Margin doodle stickers (R4) */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <TextSticker word={me.stickerWords[18]} shape="square" bg="#FFE45C" fg="#1B1220" index={2} tier={tier} />
          <TextSticker word={me.stickerWords[0]} shape="oval" bg="#52C7FF" fg="#1B1220" index={5} tier={tier} />
        </div>

        {/* R20-inspired chunky white Baloo Bhai 2 heading with navy offset shadow & peeking characters */}
        <div className="relative mx-auto flex max-w-3xl flex-col items-center py-4 text-center">
          <div aria-hidden="true" className="pointer-events-none absolute -left-2 top-2 hidden sm:block">
            <GossipCharacter index={0} mood="whisper" facing="right" size={102} />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute -right-2 bottom-2 hidden sm:block">
            <GossipCharacter index={2} mood="giggle" facing="left" size={102} />
          </div>

          <h2
            aria-label={me.chugliHeading.latin}
            className="relative z-10 flex flex-wrap items-baseline justify-center gap-x-4 gap-y-1 font-baloo font-extrabold leading-none text-white"
          >
            <span className="sr-only">{me.chugliHeading.latin}</span>
            {WORDS_OFFSETS.map((w) => (
              <span
                key={w.text}
                aria-hidden="true"
                className={`inline-block ${w.scale} ${w.y}`}
                style={{
                  transform: `rotate(${w.rotate}deg)`,
                  textShadow: '6px 7px 0 #17205E, -2px -2px 0 #1B1220, 2px -2px 0 #1B1220, -2px 2px 0 #1B1220',
                }}
              >
                {w.text}
              </span>
            ))}
          </h2>

          <p
            lang="hi"
            className="font-yatra mt-4 rounded-xl border-2 border-[#1B1220] bg-[#FFC800] px-5 py-1.5 text-2xl text-[#17205E] shadow-[4px_4px_0_#1B1220] sm:text-3xl"
          >
            {me.chugliHeading.devanagari}
          </p>
        </div>

        {/* Torn newsprint rooftop panel with the 3-character charpai cast */}
        <div className="doodle-box relative mx-auto mt-8 max-w-3xl overflow-hidden rounded-3xl bg-[#E9DDC3] px-4 pt-6 pb-4 text-[#1B1220] sm:px-8">
          <NewsprintSquiggles />
          <div className="relative z-10">
            <div className="mb-2 flex items-center justify-between">
              <TextSticker word={me.stickerWords[2]} shape="ribbon" bg="#FF2E93" fg="#F6EBD3" index={3} tier={tier} />
              <TextSticker word={me.stickerWords[4]} shape="plaque" bg="#52C7FF" fg="#1B1220" index={6} tier={tier} />
            </div>
            <RooftopCharpaiScene activeSpeaker={1} activeMood="whisper" />
          </div>
        </div>
      </div>
    </section>
  );
}
