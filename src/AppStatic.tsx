import { me } from './content/me';
import { SpriteSheet } from './art/SpriteSheet';
import { Hero } from './sections/Hero';
import { ChugliHeading } from './sections/ChugliHeading';
import { Kahani } from './sections/Kahani';
import { Kaam } from './sections/Kaam';
import { Padhai } from './sections/Padhai';
import { Kitaabein } from './sections/Kitaabein';
import { Tamge } from './sections/Tamge';
import { Playlist } from './sections/Playlist';
import { Pasand } from './sections/Pasand';
import { Khidki } from './sections/Khidki';
import { Raaste } from './sections/Raaste';
import { Footer } from './sections/Footer';

/**
 * Synchronous full-page tree rendered at build time by scripts/prerender.mjs (react-dom/server).
 * Guarantees that H1, all gossip bubbles, books, certificates, interests, and links are present in static HTML.
 */
export function AppStatic() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:border-2 focus:border-[#1B1220] focus:bg-[#FFE45C] focus:px-4 focus:py-2 focus:font-baloo focus:font-extrabold focus:text-[#1B1220]"
      >
        {me.ui.skipToContent}
      </a>
      <SpriteSheet />
      <main id="main-content">
        <Hero tier="static" />
        <ChugliHeading tier="static" />
        <Kahani tier="static" />
        <Kaam tier="static" />
        <Padhai tier="static" />
        <Kitaabein tier="static" />
        <Tamge tier="static" />
        <Playlist tier="static" />
        <Pasand tier="static" />
        <Khidki tier="static" />
        <Raaste tier="static" />
      </main>
      <Footer tier="static" />
    </>
  );
}
