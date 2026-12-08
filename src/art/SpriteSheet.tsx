/**
 * Shared SVG <symbol> sprite sheet & static wobble filter definitions.
 * Rendered once at root; every sticker reuses these symbols via <use href="#st-..." />.
 * Zero external assets, zero forbidden motifs, original hand-drawn doodle art only.
 */
export function SpriteSheet() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none fixed h-0 w-0 overflow-hidden"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* 3 static displacement filters for Hero title boil on 'high' tier only */}
        <filter id="wobble-0" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed="2" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="wobble-1" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="2" seed="9" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="wobble-2" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="17" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.0" xChannelSelector="R" yChannelSelector="G" />
        </filter>

        {/* Glitter-gold gradient for R18 accents */}
        <linearGradient id="gold-glitter-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B88412" />
          <stop offset="30%" stopColor="#FFF0A8" />
          <stop offset="55%" stopColor="#D7A92C" />
          <stop offset="80%" stopColor="#FCE07A" />
          <stop offset="100%" stopColor="#A6740C" />
        </linearGradient>

        {/* Marker hatch pattern */}
        <pattern id="doodle-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="#1B1220" strokeWidth="1.2" strokeOpacity="0.22" />
        </pattern>

        {/* ==================== HERO & OPENING STICKERS (R1, R2, R3, R5, R10, R18) ==================== */}

        <symbol id="st-elephant" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M26 52 C20 34, 42 22, 64 26 C80 28, 86 44, 82 60 C80 68, 88 70, 90 63 C92 58, 95 66, 88 74 C78 79, 72 72, 72 64 L70 82 L58 82 L58 68 L44 68 L44 82 L32 82 L32 64 C24 62, 22 57, 26 52 Z" fill="#52C7FF" />
            <path d="M40 30 L64 30 L66 56 L38 56 Z" fill="#FF2E93" />
            <circle cx="52" cy="43" r="6" fill="#FFC800" />
            <path d="M28 40 C18 42, 18 58, 28 58 C34 58, 35 45, 28 40 Z" fill="#FFC800" />
            <circle cx="71" cy="40" r="2.5" fill="#1B1220" />
            <path d="M77 52 L85 56" stroke="#F6EBD3" strokeWidth="3.5" />
          </g>
        </symbol>

        <symbol id="st-jootis" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 56 C18 42, 42 40, 62 46 C76 50, 86 38, 88 32 C92 48, 80 66, 54 68 C30 70, 14 66, 12 56 Z" fill="#E8401C" />
            <path d="M22 53 C34 46, 52 47, 64 52" fill="none" stroke="#FFC800" strokeWidth="2.4" strokeDasharray="3 4" />
            <circle cx="44" cy="57" r="4" fill="#FFC800" />
            <path d="M22 72 C28 60, 50 58, 70 64 C82 67, 90 57, 92 52 C94 68, 82 82, 58 84 C36 86, 24 80, 22 72 Z" fill="#FF2E93" />
            <circle cx="54" cy="74" r="4" fill="#7BE0B5" />
          </g>
        </symbol>

        <symbol id="st-autorickshaw" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 30 C22 18, 66 18, 74 30 L84 54 L84 72 L16 72 L16 48 Z" fill="#43B02A" />
            <path d="M18 30 C22 18, 66 18, 74 30 L74 38 L18 38 Z" fill="#FFC800" />
            <rect x="26" y="42" width="22" height="16" rx="3" fill="#52C7FF" />
            <path d="M56 42 L74 42 L78 58 L56 58 Z" fill="#F6EBD3" />
            <rect x="16" y="60" width="68" height="10" fill="#FFC800" />
            <circle cx="30" cy="76" r="10" fill="#1B1220" />
            <circle cx="30" cy="76" r="4" fill="#FF2E93" />
            <circle cx="72" cy="76" r="10" fill="#1B1220" />
            <circle cx="72" cy="76" r="4" fill="#FF2E93" />
            <circle cx="84" cy="56" r="4" fill="#FFE45C" />
          </g>
        </symbol>

        <symbol id="st-jalebi" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d="M50 50 C50 42, 60 42, 60 50 C60 62, 38 64, 36 50 C34 32, 68 28, 72 50 C76 74, 24 78, 22 50 C20 18, 82 16, 84 50 C86 80, 32 88, 18 70" stroke="#FF8A00" strokeWidth="10" />
            <path d="M50 50 C50 42, 60 42, 60 50 C60 62, 38 64, 36 50 C34 32, 68 28, 72 50 C76 74, 24 78, 22 50 C20 18, 82 16, 84 50 C86 80, 32 88, 18 70" stroke="#1B1220" strokeWidth="2.4" />
            <path d="M32 34 L36 32 M64 26 L70 28 M76 62 L73 66" stroke="#FFE45C" strokeWidth="2.6" />
          </g>
        </symbol>

        <symbol id="st-lotus" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M50 20 C62 36, 64 58, 50 74 C36 58, 38 36, 50 20 Z" fill="#FF2E93" />
            <path d="M50 74 C30 62, 22 44, 30 28 C40 40, 46 56, 50 74 Z" fill="#C2185B" />
            <path d="M50 74 C70 62, 78 44, 70 28 C60 40, 54 56, 50 74 Z" fill="#C2185B" />
            <path d="M50 76 C26 76, 12 64, 14 48 C28 54, 40 64, 50 76 Z" fill="#FF8A00" />
            <path d="M50 76 C74 76, 88 64, 86 48 C72 54, 60 64, 50 76 Z" fill="#FF8A00" />
            <path d="M24 78 Q50 88 76 78" fill="#43B02A" />
            <circle cx="50" cy="48" r="5" fill="#FFC800" />
          </g>
        </symbol>

        <symbol id="st-dove" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 60 C30 46, 48 44, 66 50 C74 52, 82 48, 86 44 C82 60, 68 72, 46 72 C32 72, 22 68, 16 74 Z" fill="#F6EBD3" />
            <path d="M40 48 C30 28, 36 16, 48 22 C54 26, 58 38, 56 48 Z" fill="#52C7FF" />
            <path d="M48 48 C48 26, 58 18, 66 26 C70 32, 66 44, 60 50 Z" fill="#F6EBD3" />
            <polygon points="84,45 93,48 84,52" fill="#FF8A00" />
            <circle cx="77" cy="46" r="2.2" fill="#1B1220" />
            <path d="M88 52 C92 58, 84 62, 78 58" fill="none" stroke="#43B02A" strokeWidth="2.4" />
          </g>
        </symbol>

        <symbol id="st-jhumkas" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="34" cy="24" r="7" fill="url(#gold-glitter-grad)" />
            <path d="M34 31 C20 34, 16 54, 16 60 L52 60 C52 54, 48 34, 34 31 Z" fill="url(#gold-glitter-grad)" />
            <circle cx="20" cy="65" r="3" fill="#F6EBD3" />
            <circle cx="29" cy="67" r="3" fill="#FF2E93" />
            <circle cx="39" cy="67" r="3" fill="#F6EBD3" />
            <circle cx="48" cy="65" r="3" fill="#FF2E93" />
            <circle cx="68" cy="30" r="7" fill="url(#gold-glitter-grad)" />
            <path d="M68 37 C54 40, 50 60, 50 66 L86 66 C86 60, 82 40, 68 37 Z" fill="#FF2E93" />
            <circle cx="54" cy="71" r="3" fill="#FFC800" />
            <circle cx="63" cy="73" r="3" fill="#F6EBD3" />
            <circle cx="73" cy="73" r="3" fill="#FFC800" />
            <circle cx="82" cy="71" r="3" fill="#F6EBD3" />
          </g>
        </symbol>

        <symbol id="st-sitar" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="72" y1="16" x2="36" y2="58" stroke="#D2551B" strokeWidth="10" />
            <line x1="72" y1="16" x2="36" y2="58" stroke="#1B1220" strokeWidth="2.4" />
            <circle cx="32" cy="68" r="18" fill="#FF8A00" />
            <circle cx="32" cy="68" r="10" fill="#FFC800" />
            <circle cx="75" cy="18" r="7" fill="#D2551B" />
            <line x1="68" y1="22" x2="77" y2="28" />
            <line x1="61" y1="30" x2="70" y2="36" />
            <line x1="54" y1="38" x2="63" y2="44" />
          </g>
        </symbol>

        <symbol id="st-tabla" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 48 C14 70, 26 84, 42 82 C56 80, 60 66, 56 48 Z" fill="#00A6A6" />
            <ellipse cx="36" cy="48" rx="20" ry="10" fill="#F6EBD3" />
            <circle cx="33" cy="48" r="6" fill="#1B1220" />
            <path d="M56 54 C54 72, 62 84, 74 84 C84 84, 88 72, 86 54 Z" fill="#D2551B" />
            <ellipse cx="71" cy="54" rx="15" ry="8" fill="#F6EBD3" />
            <circle cx="71" cy="54" r="5" fill="#1B1220" />
          </g>
        </symbol>

        <symbol id="st-dholak" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 30 C44 20, 64 20, 78 32 C84 48, 84 62, 76 74 C58 84, 38 82, 22 72 C16 58, 16 42, 22 30 Z" fill="#D2551B" />
            <ellipse cx="22" cy="51" rx="8" ry="21" fill="#F6EBD3" />
            <ellipse cx="77" cy="53" rx="7" ry="20" fill="#F6EBD3" />
            <path d="M28 32 L46 74 L62 28 L72 72" fill="none" stroke="#FFC800" strokeWidth="2.6" />
          </g>
        </symbol>

        <symbol id="st-chai-glass" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M36 22 C34 15, 42 14, 40 8" fill="none" stroke="#F6EBD3" strokeWidth="3" />
            <path d="M52 20 C50 13, 58 12, 56 6" fill="none" stroke="#F6EBD3" strokeWidth="3" />
            <path d="M66 23 C64 16, 72 15, 70 9" fill="none" stroke="#F6EBD3" strokeWidth="3" />
            <polygon points="26,30 74,30 66,86 34,86" fill="#F6EBD3" />
            <polygon points="29,42 71,42 65,83 35,83" fill="#D2551B" />
            <line x1="39" y1="42" x2="42" y2="83" strokeOpacity="0.4" />
            <line x1="50" y1="42" x2="50" y2="83" strokeOpacity="0.4" />
            <line x1="61" y1="42" x2="58" y2="83" strokeOpacity="0.4" />
          </g>
        </symbol>

        <symbol id="st-kulhad" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M24 34 L76 34 L66 84 C64 88, 36 88, 34 84 Z" fill="#D2551B" />
            <ellipse cx="50" cy="34" rx="26" ry="8" fill="#FF8A00" />
            <ellipse cx="50" cy="34" rx="20" ry="5" fill="#F6EBD3" />
            <path d="M30 56 Q50 64 70 56" fill="none" stroke="#FFC800" strokeWidth="2.4" />
          </g>
        </symbol>

        <symbol id="st-samosa" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M50 18 L84 74 C86 78, 82 84, 74 84 L26 84 C18 84, 14 78, 16 74 Z" fill="#FF8A00" />
            <path d="M50 18 L54 84" stroke="#D2551B" strokeWidth="2" />
            <circle cx="38" cy="64" r="2.2" fill="#7A1534" />
            <circle cx="62" cy="62" r="2.2" fill="#7A1534" />
            <circle cx="48" cy="48" r="2.2" fill="#7A1534" />
          </g>
        </symbol>

        <symbol id="st-hand-mirror" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="50" cy="38" rx="24" ry="28" fill="url(#gold-glitter-grad)" />
            <ellipse cx="50" cy="38" rx="17" ry="21" fill="#52C7FF" />
            <line x1="40" y1="28" x2="54" y2="42" stroke="#FFFFFF" strokeWidth="3" />
            <rect x="44" y="64" width="12" height="26" rx="5" fill="url(#gold-glitter-grad)" />
          </g>
        </symbol>

        <symbol id="st-umbrella" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 52 C18 22, 82 22, 86 52 Q74 44 68 52 Q56 44 50 52 Q38 44 32 52 Q20 44 14 52 Z" fill="#FF2E93" />
            <path d="M50 24 C40 34, 34 44, 32 52" fill="none" stroke="#FFC800" />
            <path d="M50 24 C60 34, 66 44, 68 52" fill="none" stroke="#FFC800" />
            <circle cx="50" cy="38" r="4" fill="#FFE45C" />
            <path d="M50 52 L50 82 C50 88, 40 88, 40 82" fill="none" stroke="#1B1220" strokeWidth="3.2" />
          </g>
        </symbol>

        <symbol id="st-bangles" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="50" cy="32" rx="30" ry="12" fill="none" stroke="#FF2E93" strokeWidth="8" />
            <ellipse cx="50" cy="46" rx="30" ry="12" fill="none" stroke="#FFC800" strokeWidth="8" />
            <ellipse cx="50" cy="60" rx="30" ry="12" fill="none" stroke="#00A6A6" strokeWidth="8" />
            <ellipse cx="50" cy="74" rx="30" ry="12" fill="none" stroke="#E8401C" strokeWidth="8" />
            <ellipse cx="50" cy="32" rx="30" ry="12" fill="none" stroke="#1B1220" strokeWidth="2" />
            <ellipse cx="50" cy="46" rx="30" ry="12" fill="none" stroke="#1B1220" strokeWidth="2" />
            <ellipse cx="50" cy="60" rx="30" ry="12" fill="none" stroke="#1B1220" strokeWidth="2" />
            <ellipse cx="50" cy="74" rx="30" ry="12" fill="none" stroke="#1B1220" strokeWidth="2" />
          </g>
        </symbol>

        <symbol id="st-mango" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M56 20 C76 24, 82 54, 68 74 C56 90, 32 86, 26 72 C22 62, 32 52, 36 40 C40 26, 46 18, 56 20 Z" fill="#FFC800" />
            <path d="M56 20 C68 24, 76 40, 72 56" fill="none" stroke="#FF8A00" strokeWidth="6" strokeOpacity="0.6" />
            <path d="M56 20 C60 12, 72 10, 78 16 C68 22, 60 22, 56 20 Z" fill="#43B02A" />
          </g>
        </symbol>

        <symbol id="st-marigold" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="50" cy="50" r="32" fill="#FF8A00" />
            <circle cx="50" cy="22" r="10" fill="#FFC800" />
            <circle cx="72" cy="32" r="10" fill="#FF8A00" />
            <circle cx="78" cy="54" r="10" fill="#FFC800" />
            <circle cx="66" cy="74" r="10" fill="#FF8A00" />
            <circle cx="42" cy="78" r="10" fill="#FFC800" />
            <circle cx="24" cy="64" r="10" fill="#FF8A00" />
            <circle cx="22" cy="40" r="10" fill="#FFC800" />
            <circle cx="34" cy="24" r="10" fill="#FF8A00" />
            <circle cx="50" cy="50" r="14" fill="#E8401C" />
            <circle cx="50" cy="50" r="6" fill="#FFE45C" />
          </g>
        </symbol>

        <symbol id="st-parrot" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M46 18 C62 18, 68 34, 62 52 L54 88 L42 82 L44 58 C34 50, 34 22, 46 18 Z" fill="#43B02A" />
            <path d="M40 42 C32 54, 42 68, 56 64 C52 50, 46 44, 40 42 Z" fill="#7BE0B5" />
            <path d="M60 28 C72 28, 76 36, 68 42 C64 38, 60 36, 60 28 Z" fill="#E8401C" />
            <circle cx="54" cy="30" r="2.6" fill="#1B1220" />
            <path d="M42 36 Q52 40 60 36" fill="none" stroke="#FF2E93" strokeWidth="3" />
          </g>
        </symbol>

        <symbol id="st-postbox" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M30 34 C30 16, 70 16, 70 34 L70 86 L30 86 Z" fill="#E8401C" />
            <path d="M24 34 L76 34" strokeWidth="4" />
            <rect x="38" y="42" width="24" height="7" rx="2" fill="#1B1220" />
            <rect x="38" y="56" width="24" height="18" rx="2" fill="#F6EBD3" />
            <line x1="43" y1="62" x2="57" y2="62" />
            <line x1="43" y1="68" x2="53" y2="68" />
          </g>
        </symbol>

        <symbol id="st-radio" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <line x1="26" y1="30" x2="72" y2="12" strokeWidth="3" />
            <rect x="14" y="30" width="72" height="52" rx="8" fill="#D2551B" />
            <rect x="22" y="38" width="32" height="36" rx="4" fill="#F6EBD3" />
            <line x1="26" y1="46" x2="50" y2="46" />
            <line x1="26" y1="54" x2="50" y2="54" />
            <line x1="26" y1="62" x2="50" y2="62" />
            <rect x="60" y="38" width="20" height="14" rx="2" fill="#FFC800" />
            <circle cx="65" cy="64" r="5" fill="#1B1220" />
            <circle cx="77" cy="64" r="5" fill="#1B1220" />
          </g>
        </symbol>

        <symbol id="st-kettle" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M30 42 C30 20, 70 20, 70 42" fill="none" stroke="#1F3BCC" strokeWidth="5" />
            <path d="M24 44 L74 44 L80 80 L20 80 Z" fill="#00A6A6" />
            <path d="M22 60 C10 56, 10 42, 16 38 L24 48" fill="#FF2E93" />
            <circle cx="50" cy="62" r="10" fill="#FFC800" />
            <circle cx="50" cy="62" r="4" fill="#FF2E93" />
            <ellipse cx="50" cy="44" rx="16" ry="5" fill="#FFC800" />
          </g>
        </symbol>

        <symbol id="st-tiger" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 56 C24 38, 56 36, 74 44 C82 48, 86 58, 80 68 L74 82 L64 82 L64 66 L44 66 L44 82 L32 82 L32 66 C22 66, 18 62, 20 56 Z" fill="#FF8A00" />
            <path d="M20 52 C12 46, 10 34, 18 30" fill="none" stroke="#FF8A00" strokeWidth="5" />
            <path d="M38 42 L40 54 M50 40 L52 54 M62 42 L60 54" stroke="#1B1220" strokeWidth="3" />
            <circle cx="76" cy="52" r="2.2" fill="#1B1220" />
          </g>
        </symbol>

        <symbol id="st-sparkler" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <line x1="20" y1="84" x2="54" y2="50" stroke="#1B1220" strokeWidth="4" />
            <line x1="58" y1="16" x2="58" y2="34" stroke="#FFC800" strokeWidth="3.5" />
            <line x1="84" y1="42" x2="66" y2="42" stroke="#FF2E93" strokeWidth="3.5" />
            <line x1="78" y1="22" x2="64" y2="36" stroke="#FFE45C" strokeWidth="3.5" />
            <line x1="38" y1="22" x2="50" y2="36" stroke="#52C7FF" strokeWidth="3.5" />
            <line x1="78" y1="62" x2="64" y2="48" stroke="#FFC800" strokeWidth="3.5" />
            <polygon points="58,28 63,38 74,42 63,46 58,56 53,46 42,42 53,38" fill="#FFE45C" />
          </g>
        </symbol>

        <symbol id="st-chaat-stamp" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <rect x="14" y="14" width="72" height="72" rx="4" fill="#F6EBD3" strokeDasharray="5 4" />
            <rect x="22" y="22" width="56" height="56" fill="#00A6A6" />
            <ellipse cx="50" cy="60" rx="22" ry="12" fill="#FFC800" />
            <circle cx="42" cy="54" r="6" fill="#FF8A00" />
            <circle cx="56" cy="52" r="6" fill="#FF8A00" />
            <circle cx="49" cy="46" r="5" fill="#43B02A" />
            <circle cx="50" cy="56" r="2.5" fill="#FF2E93" />
          </g>
        </symbol>

        <symbol id="st-doodle-card" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="20" y="12" width="60" height="76" rx="8" fill="#F6EBD3" />
            <rect x="27" y="20" width="46" height="60" rx="4" fill="#FFE45C" />
            <circle cx="50" cy="46" r="13" fill="#FF2E93" />
            <circle cx="45" cy="44" r="2" fill="#1B1220" />
            <circle cx="55" cy="44" r="2" fill="#1B1220" />
            <path d="M45 51 Q50 56 55 51" fill="none" />
            <polygon points="50,24 54,30 46,30" fill="#17205E" />
            <polygon points="50,76 54,70 46,70" fill="#17205E" />
          </g>
        </symbol>

        <symbol id="st-disco-ball" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <line x1="50" y1="8" x2="50" y2="24" strokeWidth="3" />
            <circle cx="50" cy="56" r="30" fill="url(#gold-glitter-grad)" />
            <path d="M22 56 L78 56 M26 42 L74 42 M26 70 L74 70" />
            <path d="M50 26 L50 86 M36 29 C30 46, 30 66, 36 83 M64 29 C70 46, 70 66, 64 83" fill="none" />
            <polygon points="82,22 85,28 91,30 85,32 82,38 79,32 73,30 79,28" fill="#FFE45C" />
          </g>
        </symbol>

        <symbol id="st-potli" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M36 22 C44 10, 56 10, 64 22" fill="none" stroke="url(#gold-glitter-grad)" strokeWidth="4" />
            <path d="M34 32 L66 32 C82 46, 82 78, 50 84 C18 78, 18 46, 34 32 Z" fill="url(#gold-glitter-grad)" />
            <path d="M36 22 L42 32 M50 20 L50 32 M64 22 L58 32" />
            <circle cx="50" cy="58" r="8" fill="#FF2E93" />
            <circle cx="34" cy="60" r="3" fill="#F6EBD3" />
            <circle cx="66" cy="60" r="3" fill="#F6EBD3" />
          </g>
        </symbol>

        <symbol id="st-doodle-cat" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M26 38 L22 18 L40 28 C46 26, 54 26, 60 28 L78 18 L74 38 C82 50, 80 76, 50 78 C20 76, 18 50, 26 38 Z" fill="#FFC800" />
            <circle cx="40" cy="48" r="3.5" fill="#1B1220" />
            <circle cx="60" cy="48" r="3.5" fill="#1B1220" />
            <polygon points="47,55 53,55 50,59" fill="#FF2E93" />
            <path d="M20 52 L32 54 M20 60 L32 59 M80 52 L68 54 M80 60 L68 59" />
          </g>
        </symbol>

        <symbol id="st-kite" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="50,12 84,46 50,82 16,46" fill="#FF2E93" />
            <polygon points="50,12 84,46 50,46" fill="#FFC800" />
            <line x1="50" y1="12" x2="50" y2="82" />
            <path d="M16 46 Q50 32 84 46" fill="none" />
            <polygon points="50,82 40,94 60,94" fill="#52C7FF" />
          </g>
        </symbol>

        <symbol id="st-mirror-disc" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="50" cy="50" r="36" fill="#FF2E93" />
            <circle cx="50" cy="50" r="28" fill="#FFC800" strokeDasharray="4 4" />
            <circle cx="50" cy="50" r="18" fill="#52C7FF" />
            <line x1="40" y1="42" x2="54" y2="56" stroke="#FFFFFF" strokeWidth="3.5" />
          </g>
        </symbol>

        <symbol id="st-pow-star" viewBox="0 0 100 100">
          <polygon
            points="50,6 60,30 88,20 72,44 94,62 66,64 68,92 48,72 24,86 32,58 8,46 36,36"
            fill="#FFE45C"
            stroke="#1B1220"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </symbol>

        {/* ==================== BUBBLE STICKERS (K1-K19, W1-W6, P1-P5) ==================== */}

        <symbol id="st-pasta" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="50" cy="64" rx="36" ry="18" fill="#F6EBD3" />
            <path d="M26 58 Q36 38 50 48 Q64 36 74 58" fill="#FFC800" />
            <path d="M32 52 Q46 42 56 54 Q66 44 70 56" fill="none" stroke="#E8401C" strokeWidth="4" />
            <circle cx="44" cy="48" r="4" fill="#43B02A" />
            <circle cx="58" cy="50" r="4" fill="#43B02A" />
          </g>
        </symbol>

        <symbol id="st-kites" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="34,14 54,34 34,54 14,34" fill="#52C7FF" />
            <polygon points="68,36 88,56 68,76 48,56" fill="#FF8A00" />
            <path d="M34 54 C38 74, 58 84, 68 76" fill="none" stroke="#FFE45C" strokeWidth="3" strokeDasharray="4 3" />
          </g>
        </symbol>

        <symbol id="st-shutter-half" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="14" y="16" width="72" height="70" rx="4" fill="#17205E" />
            <rect x="18" y="20" width="64" height="32" fill="#00A6A6" />
            <line x1="18" y1="28" x2="82" y2="28" />
            <line x1="18" y1="36" x2="82" y2="36" />
            <line x1="18" y1="44" x2="82" y2="44" />
            <rect x="26" y="58" width="48" height="22" fill="#FFC800" />
          </g>
        </symbol>

        <symbol id="st-phone-burst" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="50,8 58,22 76,16 68,32 88,42 70,54 78,72 58,68 48,88 38,68 18,74 26,54 10,42 28,32 22,16 40,22" fill="#FFE45C" />
            <rect x="36" y="26" width="28" height="48" rx="5" fill="#17205E" />
            <rect x="40" y="32" width="20" height="34" fill="#FF2E93" />
            <circle cx="50" cy="70" r="2" fill="#F6EBD3" />
          </g>
        </symbol>

        <symbol id="st-locked-hanger" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M50 20 C50 12, 60 12, 60 20 C60 26, 50 26, 50 32 L18 54 L82 54 L50 32" fill="none" stroke="#FFC800" strokeWidth="4" />
            <rect x="34" y="54" width="32" height="28" rx="4" fill="#FF2E93" />
            <path d="M42 54 L42 44 C42 38, 58 38, 58 44 L58 54" fill="none" />
            <circle cx="50" cy="68" r="4" fill="#1B1220" />
          </g>
        </symbol>

        <symbol id="st-shirt-rack" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="14" y1="24" x2="86" y2="24" strokeWidth="4" />
            <line x1="18" y1="24" x2="18" y2="86" strokeWidth="3" />
            <line x1="82" y1="24" x2="82" y2="86" strokeWidth="3" />
            <polygon points="24,36 46,36 44,70 26,70" fill="#52C7FF" />
            <polygon points="44,38 66,38 64,72 46,72" fill="#FFC800" />
            <polygon points="60,36 78,36 76,70 62,70" fill="#FF2E93" />
          </g>
        </symbol>

        <symbol id="st-message-petals" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <rect x="14" y="20" width="38" height="24" rx="10" fill="#FFE45C" />
            <rect x="46" y="42" width="40" height="24" rx="10" fill="#7BE0B5" />
            <rect x="20" y="64" width="36" height="22" rx="10" fill="#FF2E93" />
            <circle cx="74" cy="24" r="5" fill="#FF8A00" />
            <circle cx="24" cy="54" r="4" fill="#52C7FF" />
          </g>
        </symbol>

        <symbol id="st-tool-belt" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="12" y="42" width="76" height="16" rx="4" fill="#D2551B" />
            <rect x="20" y="48" width="20" height="28" rx="4" fill="#FFC800" />
            <rect x="44" y="48" width="16" height="24" rx="4" fill="#00A6A6" />
            <rect x="64" y="48" width="18" height="28" rx="4" fill="#FF2E93" />
            <path d="M28 24 L28 48 M72 26 L72 48" stroke="#52C7FF" strokeWidth="4" />
          </g>
        </symbol>

        <symbol id="st-shutter-down" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="16" y="16" width="68" height="58" rx="3" fill="#3E5C8A" />
            <line x1="16" y1="28" x2="84" y2="28" />
            <line x1="16" y1="40" x2="84" y2="40" />
            <line x1="16" y1="52" x2="84" y2="52" />
            <line x1="16" y1="64" x2="84" y2="64" />
            <polygon points="16,74 84,74 92,88 8,88" fill="#FFE45C" />
          </g>
        </symbol>

        <symbol id="st-overflowing-boxes" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="16" y="52" width="38" height="32" fill="#D2551B" />
            <rect x="46" y="46" width="38" height="38" fill="#FF8A00" />
            <rect x="28" y="24" width="34" height="28" transform="rotate(-8 45 38)" fill="#FFC800" />
            <line x1="46" y1="62" x2="84" y2="62" />
          </g>
        </symbol>

        <symbol id="st-paper-cranes" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="18,46 50,24 84,42 50,58" fill="#F6EBD3" />
            <polygon points="50,58 34,82 54,70 72,82" fill="#52C7FF" />
            <polygon points="24,22 44,14 38,34" fill="#FF2E93" />
          </g>
        </symbol>

        <symbol id="st-seedling" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 80 L40 76 L50 84 L62 76 L86 80" fill="none" strokeWidth="3.5" />
            <path d="M50 80 L50 42" fill="none" stroke="#43B02A" strokeWidth="4" />
            <path d="M50 52 C32 48, 26 32, 42 28 C50 34, 52 44, 50 52 Z" fill="#43B02A" />
            <path d="M50 46 C68 42, 76 26, 60 22 C52 28, 48 38, 50 46 Z" fill="#7BE0B5" />
          </g>
        </symbol>

        <symbol id="st-maze-brain" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M30 66 C16 62, 16 38, 32 32 C38 18, 62 18, 68 32 C84 38, 84 62, 70 66 C64 78, 36 78, 30 66 Z" fill="#9B6BFF" />
            <path d="M34 44 L48 44 L48 56 L64 56 M42 32 L58 32 L58 44" fill="none" stroke="#FFE45C" strokeWidth="3" />
          </g>
        </symbol>

        <symbol id="st-two-books" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="16" y="22" width="38" height="58" rx="3" transform="rotate(-7 35 51)" fill="#17205E" />
            <rect x="46" y="24" width="38" height="58" rx="3" transform="rotate(6 65 53)" fill="#FF8A00" />
            <line x1="56" y1="42" x2="74" y2="44" stroke="#F6EBD3" strokeWidth="3" />
          </g>
        </symbol>

        <symbol id="st-echo-rings" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <circle cx="50" cy="50" r="36" stroke="#52C7FF" strokeWidth="4" />
            <circle cx="50" cy="50" r="24" stroke="#FF2E93" strokeWidth="4" />
            <circle cx="50" cy="50" r="12" fill="#FFE45C" stroke="#1B1220" />
          </g>
        </symbol>

        <symbol id="st-sealed-envelope" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="14" y="26" width="72" height="50" rx="4" fill="#F6EBD3" />
            <polygon points="14,26 50,54 86,26" fill="#E9DDC3" />
            <rect x="40" y="46" width="20" height="18" rx="3" fill="#FFC800" />
            <path d="M44 46 L44 39 C44 34, 56 34, 56 39 L56 46" fill="none" />
          </g>
        </symbol>

        <symbol id="st-footprints" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="34" cy="40" rx="10" ry="18" transform="rotate(-12 34 40)" fill="#7BE0B5" />
            <circle cx="28" cy="18" r="4" fill="#7BE0B5" />
            <ellipse cx="64" cy="64" rx="10" ry="18" transform="rotate(10 64 64)" fill="#FFC800" />
            <circle cx="68" cy="42" r="4" fill="#FFC800" />
          </g>
        </symbol>

        <symbol id="st-lit-window" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M24 84 L24 38 C24 18, 76 18, 76 38 L76 84 Z" fill="#FFE45C" />
            <line x1="50" y1="22" x2="50" y2="84" />
            <line x1="24" y1="54" x2="76" y2="54" />
            <rect x="18" y="80" width="64" height="8" rx="2" fill="#D2551B" />
          </g>
        </symbol>

        <symbol id="st-receipt" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="24,14 76,14 76,84 68,78 60,86 50,78 40,86 32,78 24,84" fill="#F6EBD3" />
            <line x1="34" y1="30" x2="66" y2="30" />
            <line x1="34" y1="44" x2="60" y2="44" />
            <line x1="34" y1="58" x2="66" y2="58" />
          </g>
        </symbol>

        <symbol id="st-shirt-hanger" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M50 18 C50 12, 58 12, 58 18 L50 28" fill="none" strokeWidth="3" />
            <polygon points="32,30 68,30 82,46 72,54 66,48 66,82 34,82 34,48 28,54 18,46" fill="#FF8A00" />
            <polygon points="44,30 56,30 50,40" fill="#F6EBD3" />
          </g>
        </symbol>

        <symbol id="st-checklist" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="20" y="14" width="60" height="72" rx="6" fill="#F6EBD3" />
            <path d="M30 34 L36 40 L46 28 M30 54 L36 60 L46 48 M30 74 L36 80 L46 68" fill="none" stroke="#43B02A" strokeWidth="3.2" />
            <line x1="52" y1="34" x2="70" y2="34" />
            <line x1="52" y1="54" x2="70" y2="54" />
            <line x1="52" y1="74" x2="68" y2="74" />
          </g>
        </symbol>

        <symbol id="st-laptop-brackets" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="20" y="24" width="60" height="42" rx="4" fill="#17205E" />
            <polygon points="10,74 90,74 82,66 18,66" fill="#FFC800" />
            <path d="M40 38 L32 45 L40 52 M60 38 L68 45 L60 52 M52 36 L48 54" fill="none" stroke="#7BE0B5" strokeWidth="3" />
          </g>
        </symbol>

        <symbol id="st-megaphone" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="20,44 74,22 74,74 20,56" fill="#FF2E93" />
            <rect x="28" y="56" width="10" height="22" rx="3" fill="#FFC800" />
            <path d="M82 36 L90 30 M84 48 L92 48 M82 60 L90 66" stroke="#FFE45C" strokeWidth="3.5" />
          </g>
        </symbol>

        <symbol id="st-balance-scale" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="50" y1="18" x2="50" y2="80" strokeWidth="4" />
            <line x1="20" y1="30" x2="80" y2="30" strokeWidth="3.5" />
            <path d="M20 30 L12 56 L28 56 Z" fill="#FFC800" />
            <path d="M80 30 L72 56 L88 56 Z" fill="#FFC800" />
            <rect x="34" y="78" width="32" height="8" rx="3" fill="#00A6A6" />
          </g>
        </symbol>

        <symbol id="st-school-bell" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M50 20 C32 22, 26 42, 22 66 L78 66 C74 42, 68 22, 50 20 Z" fill="#FFC800" />
            <circle cx="50" cy="72" r="7" fill="#FF2E93" />
            <path d="M14 44 Q10 52 14 60 M86 44 Q90 52 86 60" fill="none" stroke="#FFE45C" strokeWidth="3" />
          </g>
        </symbol>

        <symbol id="st-textbook-stack" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="18" y="62" width="64" height="18" rx="3" fill="#1F3BCC" />
            <rect x="22" y="42" width="60" height="18" rx="3" fill="#FF8A00" />
            <rect x="16" y="22" width="62" height="18" rx="3" fill="#FFE45C" />
            <line x1="28" y1="31" x2="66" y2="31" />
          </g>
        </symbol>

        <symbol id="st-pencil-ruler" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="18" y="42" width="66" height="16" rx="2" transform="rotate(-38 50 50)" fill="#52C7FF" />
            <polygon points="22,22 72,72 82,82 64,78 14,28" fill="#FFC800" />
            <polygon points="72,72 82,82 64,78" fill="#FF2E93" />
          </g>
        </symbol>

        <symbol id="st-speech-balloons" viewBox="0 0 100 100">
          <g stroke="#1B1220" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="14" y="20" width="44" height="32" rx="12" fill="#FFE45C" />
            <polygon points="26,52 20,64 36,52" fill="#FFE45C" />
            <rect x="42" y="44" width="44" height="32" rx="12" fill="#52C7FF" />
            <polygon points="70,76 78,86 60,76" fill="#52C7FF" />
          </g>
        </symbol>
      </defs>
    </svg>
  );
}
