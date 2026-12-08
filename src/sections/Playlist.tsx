import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { me } from '../content/me';
import { ScallopBorder } from '../art/Patterns';
import type { PerfTier } from '../motion/getTier';
import { usePauseOffscreen } from '../motion/usePauseOffscreen';

const BG_CYCLE = ['#5B2EFF', '#17205E', '#7A1534', '#1D5C45'];
const FRAME_COLORS = ['#FF2E93', '#B6FF3B', '#52C7FF', '#FFC800', '#FF8A00', '#7BE0B5', '#9B6BFF', '#FFE45C'];

/**
 * 7.8 DIL KI PLAYLIST (Music & movies, R19 + R11)
 * Colours: electric violet (#5B2EFF), lime (#B6FF3B), hot pink (#FF2E93), ink (#1B1220).
 * Copy: ONLY 'I love music. I love movies.' (existing facts only).
 * Interactions: boombox dial cycles bg tokens, clapperboard 'Take 2' claps, OFF-by-default 'Volume up' starts synthesized Web Audio API beat.
 * Animation signature: PULSE and STRIP.
 */
export function Playlist({ tier }: { tier: PerfTier }) {
  const { ref, paused } = usePauseOffscreen(tier);
  const stripRef = useRef<HTMLDivElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const beatTimerRef = useRef<number>(0);

  const [bgIdx, setBgIdx] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const [beatStep, setBeatStep] = useState(0);
  const [clapped, setClapped] = useState(false);

  // Scroll-scrubbed film strip unrolling across the page
  useEffect(() => {
    if (tier === 'static' || typeof window === 'undefined' || !stripRef.current || !ref.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stripRef.current,
        { xPercent: 8 },
        {
          xPercent: -24,
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.4,
          },
        },
      );
    }, ref);

    return () => ctx.revert();
  }, [tier, ref]);

  // Clean up Web Audio on unmount
  useEffect(() => {
    return () => {
      window.clearInterval(beatTimerRef.current);
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, []);

  const stopBeat = () => {
    window.clearInterval(beatTimerRef.current);
    setSoundOn(false);
    try {
      localStorage.setItem('nukkad_sound', 'off');
    } catch {
      // ignore
    }
  };

  const toggleBeat = () => {
    if (soundOn) {
      stopBeat();
      return;
    }

    if (typeof window === 'undefined') return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = audioCtxRef.current ?? new AudioCtx();
    audioCtxRef.current = ctx;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    setSoundOn(true);
    try {
      localStorage.setItem('nukkad_sound', 'on');
    } catch {
      // ignore
    }

    let step = 0;
    const notes = [261.63, 329.63, 392.0, 329.63, 293.66, 349.23, 440.0, 392.0];

    const playTick = () => {
      if (!audioCtxRef.current || audioCtxRef.current.state !== 'running') return;
      const now = audioCtxRef.current.currentTime;

      // Soft warm synth pluck
      const osc = audioCtxRef.current.createOscillator();
      const gain = audioCtxRef.current.createGain();
      osc.type = step % 2 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(notes[step % notes.length], now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.06, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(gain);
      gain.connect(audioCtxRef.current.destination);
      osc.start(now);
      osc.stop(now + 0.26);

      setBeatStep((s) => (s + 1) % 4);
      step += 1;
    };

    playTick();
    beatTimerRef.current = window.setInterval(playTick, 380);
  };

  const triggerClap = () => {
    setClapped(true);
    window.setTimeout(() => setClapped(false), 320);
  };

  if (!me.playlistCopy.trim()) return null;

  return (
    <section
      id="playlist"
      ref={(node) => {
        ref.current = node;
      }}
      className={`section-cv paper-grain relative -mt-4 overflow-hidden px-4 py-16 text-[#F6EBD3] transition-colors duration-300 sm:px-8 sm:py-22 ${
        paused ? 'loops-paused' : ''
      }`}
      style={{ backgroundColor: BG_CYCLE[bgIdx] }}
    >
      {/* R11 Scalloped Top Border */}
      <div className="absolute inset-x-0 top-0">
        <ScallopBorder fill="#B6FF3B" />
      </div>

      <div className="mx-auto max-w-5xl pt-4">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2
            className="font-bowlby uppercase tracking-wide text-[#B6FF3B]"
            style={{
              fontSize: 'clamp(2.2rem, 8vw, 5rem)',
              textShadow: '5px 5px 0 #1B1220',
            }}
          >
            {me.sectionTitles.playlist}
          </h2>

          {/* OFF-by-default Volume Up / Mute sticker button */}
          <button
            type="button"
            aria-pressed={soundOn}
            onClick={toggleBeat}
            className="sticker-card sticker-peel min-h-[48px] rounded-2xl bg-[#FF2E93] px-5 py-2.5 font-baloo text-base font-extrabold text-[#F6EBD3] transition-transform hover:scale-105"
          >
            {soundOn ? `${me.ui.soundOffLabel} ■` : `${me.ui.soundOnLabel} ♪`}
          </button>
        </div>

        {/* Neon Cinema Sign: ONLY 'I love music. I love movies.' */}
        <div className="doodle-box relative mx-auto mb-10 max-w-2xl rounded-3xl bg-[#1B1220] px-6 py-8 text-center shadow-[8px_8px_0_#FF2E93]">
          {/* Curtain edges */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-7 rounded-l-2xl bg-[#FF2E93]" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-7 rounded-r-2xl bg-[#FF2E93]" />
          <p className="font-baloo relative z-10 text-3xl font-extrabold tracking-wide text-[#B6FF3B] sm:text-4xl">
            {me.playlistCopy}
          </p>
        </div>

        {/* Stage: Boombox (tap dial cycles colour), Record Player, Clapperboard ('Take 2'), Popcorn Tub */}
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
          {/* Boombox with pulsing speakers & interactive dial */}
          <div className="flex flex-col items-center md:col-span-6">
            <svg viewBox="0 0 320 200" className="w-full max-w-sm" aria-hidden="true">
              <g stroke="#1B1220" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                {/* Handle */}
                <path d="M62 48 L62 20 L258 20 L258 48" fill="none" stroke="#B6FF3B" strokeWidth="10" />
                <path d="M62 48 L62 20 L258 20 L258 48" fill="none" stroke="#1B1220" strokeWidth="3" />
                {/* Body */}
                <rect x="20" y="48" width="280" height="136" rx="16" fill="#FF2E93" />
                <rect x="34" y="60" width="252" height="28" rx="6" fill="#1B1220" />
                {/* Cassette window */}
                <rect x="122" y="102" width="76" height="58" rx="6" fill="#F6EBD3" />
                <circle cx="144" cy="130" r="10" fill="#1B1220" className={soundOn ? 'wheel-spin' : ''} />
                <circle cx="176" cy="130" r="10" fill="#1B1220" className={soundOn ? 'wheel-spin' : ''} />
                <circle cx="144" cy="130" r="3" fill="#B6FF3B" />
                <circle cx="176" cy="130" r="3" fill="#B6FF3B" />

                {/* Left pulsing speaker */}
                <circle
                  cx="72"
                  cy="132"
                  r={soundOn && beatStep % 2 === 0 ? 37 : 33}
                  fill="#B6FF3B"
                />
                <circle cx="72" cy="132" r="17" fill="#17205E" />
                <circle cx="72" cy="132" r="7" fill="#FFC800" />

                {/* Right pulsing speaker */}
                <circle
                  cx="248"
                  cy="132"
                  r={soundOn && beatStep % 2 === 1 ? 37 : 33}
                  fill="#B6FF3B"
                />
                <circle cx="248" cy="132" r="17" fill="#17205E" />
                <circle cx="248" cy="132" r="7" fill="#FFC800" />
              </g>
            </svg>

            <button
              type="button"
              onClick={() => setBgIdx((i) => (i + 1) % BG_CYCLE.length)}
              aria-label={me.ui.cycleColorAria}
              className="sticker-card mt-3 min-h-[44px] rounded-full bg-[#B6FF3B] px-5 py-2 font-baloo text-sm font-extrabold text-[#1B1220] transition-transform hover:scale-105"
            >
              {me.ui.cycleColorAria}
            </button>
          </div>

          {/* Record player + Clapperboard ('Take 2') + Original Popcorn Tub */}
          <div className="flex flex-wrap items-center justify-center gap-6 md:col-span-6">
            {/* Small Record Player */}
            <svg width="128" height="128" viewBox="0 0 130 130" aria-hidden="true">
              <g stroke="#1B1220" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <rect x="10" y="16" width="110" height="98" rx="12" fill="#FFE45C" />
                <g className={tier !== 'static' ? 'record-spin' : ''}>
                  <circle cx="58" cy="65" r="38" fill="#1B1220" />
                  <circle cx="58" cy="65" r="24" fill="none" stroke="#52C7FF" strokeWidth="1.5" strokeDasharray="6 6" />
                  <circle cx="58" cy="65" r="13" fill="#FF2E93" />
                  <circle cx="58" cy="65" r="3.5" fill="#FFE45C" />
                </g>
                <line x1="106" y1="30" x2="88" y2="74" stroke="#1B1220" strokeWidth="4" />
                <circle cx="106" cy="30" r="6" fill="#00A6A6" />
              </g>
            </svg>

            {/* Interactive Clapperboard 'Take 2' */}
            <button
              type="button"
              onClick={triggerClap}
              aria-label={me.ui.clapBoardAria}
              className="sticker-card flex min-h-[120px] min-w-[136px] flex-col overflow-hidden rounded-xl bg-[#1B1220] p-0 text-[#F6EBD3] transition-transform hover:scale-105"
            >
              <span
                aria-hidden="true"
                className="block h-7 w-full border-b-2 border-[#1B1220] transition-transform duration-150"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(-45deg, #F6EBD3 0 12px, #1B1220 12px 24px)',
                  transformOrigin: 'left bottom',
                  transform: clapped ? 'rotate(0deg)' : 'rotate(-14deg)',
                }}
              />
              <span className="flex flex-1 flex-col items-center justify-center px-4 py-3">
                <span className="font-bowlby text-xl text-[#B6FF3B]">{me.stickerWords[8]}</span>
              </span>
            </button>

            {/* Unbranded Popcorn Tub */}
            <svg width="96" height="114" viewBox="0 0 100 120" aria-hidden="true">
              <g stroke="#1B1220" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="32" cy="34" r="12" fill="#FFE45C" />
                <circle cx="50" cy="26" r="14" fill="#F6EBD3" />
                <circle cx="68" cy="34" r="12" fill="#FFE45C" />
                <circle cx="42" cy="40" r="11" fill="#F6EBD3" />
                <circle cx="58" cy="40" r="11" fill="#FFC800" />
                <polygon points="18,46 82,46 72,110 28,110" fill="#FF2E93" />
                <line x1="36" y1="46" x2="40" y2="110" stroke="#F6EBD3" strokeWidth="7" />
                <line x1="64" y1="46" x2="60" y2="110" stroke="#F6EBD3" strokeWidth="7" />
              </g>
            </svg>
          </div>
        </div>
      </div>

      {/* Scroll-scrubbed Film Strip unrolling across the section */}
      <div
        aria-hidden="true"
        className="relative -mx-8 mt-12 overflow-hidden border-y-4 border-[#1B1220] bg-[#1B1220] py-3"
      >
        <div ref={stripRef} className="flex w-max items-center gap-3 px-4">
          {FRAME_COLORS.concat(FRAME_COLORS).map((c, idx) => (
            <div
              key={idx}
              className="flex h-16 w-24 shrink-0 items-center justify-center rounded-md border-2 border-[#F6EBD3]/60"
              style={{ backgroundColor: c }}
            >
              <span className="h-3 w-3 rounded-full border-2 border-[#1B1220] bg-[#F6EBD3]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
