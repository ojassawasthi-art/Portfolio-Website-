import type { SpeakerIndex } from '../content/me';

export type CastMood = 'idle' | 'whisper' | 'gasp' | 'sip' | 'nod' | 'giggle';

interface GossipCharacterProps {
  index: SpeakerIndex;
  mood?: CastMood;
  facing?: 'left' | 'right';
  size?: number;
  className?: string;
}

/**
 * Three original, gender-neutral, friendly doodle gossip characters (R20 inspired, original designs):
 * 0: Round face, pigtails, and hoop earrings
 * 1: Spiky hair and big round glasses
 * 2: Cozy beanie and bob haircut
 */
export function GossipCharacter({
  index,
  mood = 'idle',
  facing = 'right',
  size = 96,
  className = '',
}: GossipCharacterProps) {
  const leanClass =
    mood === 'whisper'
      ? facing === 'right'
        ? 'translate-x-1 -rotate-3'
        : '-translate-x-1 rotate-3'
      : mood === 'gasp'
        ? '-translate-y-1.5 scale-105'
        : mood === 'giggle'
          ? 'rotate-3 scale-105'
          : mood === 'nod'
            ? 'translate-y-1'
            : '';

  const shirtColors = ['#FFC800', '#52C7FF', '#7BE0B5'] as const;
  const skinColors = ['#F3C69F', '#E2A97E', '#EBB68D'] as const;

  const shirt = shirtColors[index];
  const skin = skinColors[index];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      aria-hidden="true"
      className={`shrink-0 transition-transform duration-200 ${leanClass} ${className}`}
      style={{ transform: facing === 'left' ? 'scaleX(-1)' : undefined }}
    >
      <g stroke="#1B1220" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {/* Shoulders / sweater */}
        <path d="M24 114 C26 86, 42 78, 60 78 C78 78, 94 86, 96 114 Z" fill={shirt} />
        <path d="M46 80 L60 92 L74 80" fill="none" strokeWidth="2.4" />

        {/* Back hair per character */}
        {index === 0 && (
          <>
            <circle cx="24" cy="48" r="13" fill="#17205E" />
            <circle cx="96" cy="48" r="13" fill="#17205E" />
            <circle cx="31" cy="44" r="4" fill="#FF2E93" />
            <circle cx="89" cy="44" r="4" fill="#FF2E93" />
          </>
        )}

        {index === 2 && (
          <path d="M26 48 C22 68, 28 84, 38 82 L82 82 C92 84, 98 68, 94 48 Z" fill="#17205E" />
        )}

        {/* Head */}
        <circle cx="60" cy="52" r="27" fill={skin} />

        {/* Ears & hoops for character 0 */}
        <circle cx="33" cy="54" r="5" fill={skin} />
        <circle cx="87" cy="54" r="5" fill={skin} />
        {index === 0 && (
          <>
            <circle cx="30" cy="64" r="6" fill="none" stroke="#FFC800" strokeWidth="3" />
            <circle cx="90" cy="64" r="6" fill="none" stroke="#FFC800" strokeWidth="3" />
          </>
        )}

        {/* Top hair / headwear */}
        {index === 0 && (
          <path d="M33 46 C36 22, 84 22, 87 46 C76 34, 44 34, 33 46 Z" fill="#17205E" />
        )}

        {index === 1 && (
          <path
            d="M32 46 L26 28 L42 32 L46 14 L58 28 L70 12 L74 30 L92 26 L86 46 C76 34, 44 34, 32 46 Z"
            fill="#1B1220"
          />
        )}

        {index === 2 && (
          <>
            <path d="M32 42 C34 18, 86 18, 88 42 Z" fill="#FF2E93" />
            <rect x="30" y="34" width="60" height="10" rx="5" fill="#FFC800" />
            <circle cx="60" cy="17" r="6" fill="#FFE45C" />
          </>
        )}

        {/* Eyes based on mood */}
        {mood === 'giggle' ? (
          <>
            <path d="M44 50 Q50 44 56 50" fill="none" strokeWidth="3" />
            <path d="M64 50 Q70 44 76 50" fill="none" strokeWidth="3" />
          </>
        ) : mood === 'gasp' ? (
          <>
            <circle cx="49" cy="50" r="6" fill="#FFFFFF" />
            <circle cx="71" cy="50" r="6" fill="#FFFFFF" />
            <circle cx="50" cy="50" r="2.2" fill="#1B1220" />
            <circle cx="72" cy="50" r="2.2" fill="#1B1220" />
          </>
        ) : (
          <>
            <circle cx="49" cy="50" r="5" fill="#FFFFFF" />
            <circle cx="71" cy="50" r="5" fill="#FFFFFF" />
            <circle cx={mood === 'whisper' ? 51 : 49.5} cy="50" r="2.4" fill="#1B1220" />
            <circle cx={mood === 'whisper' ? 73 : 71.5} cy="50" r="2.4" fill="#1B1220" />
          </>
        )}

        {/* Glasses for character 1 */}
        {index === 1 && (
          <g fill="none" stroke="#1B1220" strokeWidth="2.8">
            <circle cx="49" cy="50" r="9.5" />
            <circle cx="71" cy="50" r="9.5" />
            <line x1="58.5" y1="50" x2="61.5" y2="50" />
          </g>
        )}

        {/* Cheeks */}
        <circle cx="40" cy="59" r="3.5" fill="#FF2E93" fillOpacity="0.4" stroke="none" />
        <circle cx="80" cy="59" r="3.5" fill="#FF2E93" fillOpacity="0.4" stroke="none" />

        {/* Mouth based on mood */}
        {mood === 'gasp' && <circle cx="60" cy="65" r="5" fill="#7A1534" />}
        {mood === 'giggle' && <path d="M51 62 Q60 73 69 62 Z" fill="#FF2E93" />}
        {mood === 'whisper' && <ellipse cx="64" cy="65" rx="3.5" ry="4.5" fill="#7A1534" />}
        {(mood === 'idle' || mood === 'nod') && (
          <path d="M53 64 Q60 70 67 64" fill="none" strokeWidth="2.8" />
        )}
        {mood === 'sip' && <circle cx="60" cy="64" r="3" fill="#7A1534" />}

        {/* Hands / props based on mood */}
        {mood === 'whisper' && (
          <path d="M68 74 C76 68, 80 62, 74 58 C68 58, 66 66, 66 74 Z" fill={skin} />
        )}
        {mood === 'sip' && (
          <g transform="translate(64,66)">
            <polygon points="0,4 18,4 15,24 3,24" fill="#F6EBD3" />
            <polygon points="2,10 16,10 14,22 4,22" fill="#D2551B" />
          </g>
        )}
      </g>
    </svg>
  );
}

/**
 * Rooftop charpai with chai glasses and snack plate for the three characters at dusk.
 */
export function RooftopCharpaiScene({
  activeSpeaker,
  activeMood,
}: {
  activeSpeaker: SpeakerIndex | null;
  activeMood: CastMood;
}) {
  return (
    <div className="relative mx-auto flex max-w-2xl flex-col items-center pt-4" aria-hidden="true">
      {/* Three characters perched on the charpai */}
      <div className="relative z-10 flex items-end justify-center gap-2 sm:gap-8">
        <GossipCharacter
          index={0}
          mood={activeSpeaker === 0 ? activeMood : 'sip'}
          facing="right"
          size={92}
        />
        <GossipCharacter
          index={1}
          mood={activeSpeaker === 1 ? activeMood : 'whisper'}
          facing="right"
          size={96}
        />
        <GossipCharacter
          index={2}
          mood={activeSpeaker === 2 ? activeMood : 'giggle'}
          facing="left"
          size={92}
        />
      </div>

      {/* Woven charpai + chai glasses + snacks */}
      <svg viewBox="0 0 460 110" className="-mt-4 w-full max-w-lg">
        <g stroke="#1B1220" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {/* Wooden frame */}
          <rect x="30" y="34" width="400" height="24" rx="6" fill="#D2551B" />
          {/* Woven rope crisscross */}
          <path
            d="M46 36 L68 56 M76 36 L98 56 M106 36 L128 56 M136 36 L158 56 M166 36 L188 56 M196 36 L218 56 M226 36 L248 56 M256 36 L278 56 M286 36 L308 56 M316 36 L338 56 M346 36 L368 56 M376 36 L398 56"
            stroke="#F6EBD3"
            strokeWidth="2.4"
          />
          <path
            d="M68 36 L46 56 M98 36 L76 56 M128 36 L106 56 M158 36 L136 56 M188 36 L166 56 M218 36 L196 56 M248 36 L226 56 M278 36 L256 56 M308 36 L286 56 M338 36 L316 56 M368 36 L346 56 M398 36 L376 56"
            stroke="#FFC800"
            strokeWidth="2"
          />
          {/* Charpai legs */}
          <rect x="44" y="58" width="14" height="44" rx="4" fill="#7A1534" />
          <rect x="402" y="58" width="14" height="44" rx="4" fill="#7A1534" />
          <rect x="92" y="58" width="11" height="34" rx="3" fill="#17205E" />
          <rect x="357" y="58" width="11" height="34" rx="3" fill="#17205E" />

          {/* Snacks plate & chai glasses on the charpai */}
          <ellipse cx="230" cy="34" rx="34" ry="9" fill="#F6EBD3" />
          <polygon points="218,32 228,16 238,32" fill="#FF8A00" />
          <polygon points="232,34 242,19 252,34" fill="#FFC800" />
          {/* Chai glass 1 */}
          <polygon points="154,14 174,14 170,36 158,36" fill="#F6EBD3" />
          <polygon points="156,20 172,20 169,34 159,34" fill="#D2551B" />
          {/* Chai glass 2 */}
          <polygon points="286,14 306,14 302,36 290,36" fill="#F6EBD3" />
          <polygon points="288,20 304,20 301,34 291,34" fill="#D2551B" />
        </g>
      </svg>
    </div>
  );
}
