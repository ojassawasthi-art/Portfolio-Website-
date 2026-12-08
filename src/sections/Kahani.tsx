import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { me, type GossipBubble, type SpeakerIndex } from '../content/me';
import { GossipCharacter, type CastMood } from '../art/GossipCast';
import { DieCutSticker, TextSticker } from '../art/Sticker';
import { RupeeText } from '../components/RupeeText';
import type { PerfTier } from '../motion/getTier';
import { usePauseOffscreen } from '../motion/usePauseOffscreen';

const MOOD_CYCLE: CastMood[] = ['gasp', 'giggle', 'nod', 'whisper'];

/**
 * 7.3 KAHANI (Story as gossip, K1 to K19 + optional extraStories)
 * Colours: maroon dusk (#5D112A) with halftone sky, turmeric (#FFC800), sky (#52C7FF), cream bubbles (#F6EBD3).
 * Composition: rooftop group chat with chapter number stickers & top progress bunting.
 * Animation signature: WHISPER (typing dots, character reactions on tap, scroll-scrubbed bubble pops).
 */
export function Kahani({ tier }: { tier: PerfTier }) {
  const { ref, paused } = usePauseOffscreen(tier);
  const listRef = useRef<HTMLOListElement | null>(null);
  const [readCount, setReadCount] = useState(1);
  const [typingId, setTypingId] = useState<string | null>(null);
  const [reacted, setReacted] = useState<Record<string, CastMood>>({});

  const bubbles: GossipBubble[] = [...me.kahani, ...me.extraStories].filter(
    (b) => b.text.trim().length > 0,
  );

  useEffect(() => {
    if (tier === 'static' || typeof window === 'undefined' || !listRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const items = listRef.current.querySelectorAll<HTMLElement>('[data-bubble-item]');
    const ctx = gsap.context(() => {
      items.forEach((el, idx) => {
        const bubbleId = el.getAttribute('data-bubble-id') || '';
        gsap.fromTo(
          el,
          { opacity: 0.25, y: 24, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.52,
            ease: 'back.out(1.4)',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
              onEnter: () => {
                setReadCount((prev) => Math.max(prev, idx + 1));
                setTypingId(bubbleId);
                window.setTimeout(() => {
                  setTypingId((curr) => (curr === bubbleId ? null : curr));
                }, 600);
              },
            },
          },
        );
      });
    }, listRef);

    return () => ctx.revert();
  }, [tier, bubbles.length]);

  if (bubbles.length === 0) return null;

  const handleBubbleTap = (b: GossipBubble) => {
    const current = reacted[b.id];
    const nextIdx = current ? (MOOD_CYCLE.indexOf(current) + 1) % MOOD_CYCLE.length : 0;
    setReacted((prev) => ({ ...prev, [b.id]: MOOD_CYCLE[nextIdx] }));
  };

  return (
    <section
      id="kahani"
      ref={(node) => {
        ref.current = node;
      }}
      className={`section-cv halftone-sky relative overflow-hidden bg-[#5D112A] px-4 py-14 text-[#F6EBD3] sm:px-8 sm:py-20 ${
        paused ? 'loops-paused' : ''
      }`}
    >
      <div className="mx-auto max-w-4xl">
        {/* Section Heading + Section-specific reading progress bunting */}
        <div className="mb-10 flex flex-col items-center text-center">
          <h2
            className="font-bowlby uppercase tracking-wide text-[#FFE45C]"
            style={{
              fontSize: 'clamp(2.4rem, 9vw, 5.5rem)',
              textShadow: '5px 5px 0 #1B1220',
            }}
          >
            {me.sectionTitles.kahani}
          </h2>

          {/* Local progress bunting that fills flags as bubbles are read */}
          <div
            aria-hidden="true"
            className="mt-4 flex flex-wrap items-center justify-center gap-1"
          >
            {bubbles.map((b, idx) => {
              const filled = tier === 'static' || idx < readCount;
              const palette = ['#FFC800', '#52C7FF', '#FF2E93', '#7BE0B5', '#FF8A00'];
              return (
                <svg key={b.id} width="18" height="16" viewBox="0 0 18 16">
                  <polygon
                    points="1,1 17,1 9,15"
                    fill={filled ? palette[idx % palette.length] : '#3A0A1B'}
                    stroke="#1B1220"
                    strokeWidth="1.6"
                  />
                </svg>
              );
            })}
          </div>
        </div>

        {/* Gossip Bubbles K1–K19 */}
        <ol ref={listRef} className="space-y-7">
          {bubbles.map((b, idx) => {
            const align = idx % 3 === 0 ? 'left' : idx % 3 === 1 ? 'right' : 'center';
            const mood: CastMood =
              reacted[b.id] ?? (b.isSecret ? 'whisper' : b.isQuote ? 'nod' : 'idle');

            const alignClass =
              align === 'left'
                ? 'mr-auto'
                : align === 'right'
                  ? 'ml-auto'
                  : 'mx-auto';

            const bubbleBg = b.isQuote
              ? '#FFC800'
              : b.isSecret
                ? '#17205E'
                : '#F6EBD3';
            const bubbleFg = b.isSecret ? '#F6EBD3' : '#1B1220';

            return (
              <li
                key={b.id}
                data-bubble-item
                data-bubble-id={b.id}
                className={`relative max-w-xl ${alignClass}`}
              >
                {/* Faint hand-drawn chapter page number sticker */}
                {typeof b.chapter === 'number' && (
                  <div aria-hidden="true" className="mb-2 flex items-center gap-2">
                    <span className="inline-flex h-8 w-8 -rotate-6 items-center justify-center rounded-full border-2 border-[#1B1220] bg-[#52C7FF] font-baloo text-sm font-extrabold text-[#1B1220] shadow-[2px_2px_0_#1B1220]">
                      0{b.chapter}
                    </span>
                  </div>
                )}

                {/* Brief 600ms typing indicator */}
                {typingId === b.id && tier !== 'static' && (
                  <div
                    aria-hidden="true"
                    className="mb-1.5 inline-flex items-center gap-1 rounded-full border-2 border-[#1B1220] bg-[#FFE45C] px-3 py-1"
                  >
                    <span className="typing-dot-1 h-2 w-2 rounded-full bg-[#1B1220]" />
                    <span className="typing-dot-2 h-2 w-2 rounded-full bg-[#1B1220]" />
                    <span className="typing-dot-3 h-2 w-2 rounded-full bg-[#1B1220]" />
                  </div>
                )}

                <div
                  className={`flex items-end gap-3 ${
                    align === 'right' ? 'flex-row-reverse' : 'flex-row'
                  }`}
                >
                  {/* Speaking character avatar */}
                  <GossipCharacter
                    index={b.speaker as SpeakerIndex}
                    mood={mood}
                    facing={align === 'right' ? 'left' : 'right'}
                    size={68}
                  />

                  {/* Interactive speech bubble */}
                  <button
                    type="button"
                    onClick={() => handleBubbleTap(b)}
                    className={`doodle-box relative flex-1 rounded-2xl p-4 text-left transition-transform duration-150 hover:-translate-y-0.5 sm:p-5 ${
                      b.isQuote ? 'font-rozha text-xl sm:text-2xl' : 'font-mukta text-base sm:text-lg'
                    }`}
                    style={{ backgroundColor: bubbleBg, color: bubbleFg }}
                  >
                    {/* Secret flashing 'Shh!' sticker on K17 */}
                    {b.isSecret && (
                      <span className="mb-2 inline-block">
                        <TextSticker
                          word={me.stickerWords[0]}
                          shape="oval"
                          bg="#FF2E93"
                          fg="#F6EBD3"
                          index={idx}
                          tier={tier}
                        />
                      </span>
                    )}

                    <p className="leading-relaxed">
                      <RupeeText text={b.text} />
                    </p>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                      {b.sourceTag && (
                        <span
                          aria-hidden="true"
                          className="font-caveat inline-block -rotate-2 rounded bg-[#FFE45C] px-2 py-0.5 text-base text-[#1B1220] ring-1 ring-[#1B1220]"
                        >
                          {me.stickerWords[23]}
                        </span>
                      )}

                      {b.sticker && (
                        <div className="ml-auto">
                          <DieCutSticker
                            symbol={b.sticker}
                            size={52}
                            index={idx}
                            tier={tier}
                            draggable={false}
                            peel={false}
                          />
                        </div>
                      )}
                    </div>
                  </button>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
