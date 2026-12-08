import { lazy, Suspense, useEffect, useState } from 'react';
import { me } from './content/me';
import { SpriteSheet } from './art/SpriteSheet';
import { BuntingProgress } from './components/BuntingProgress';
import { DestinationBoard } from './components/DestinationBoard';
import { GlobalEffects } from './components/GlobalEffects';
import { Opening } from './sections/Opening';
import { Hero } from './sections/Hero';
import { getTier, type PerfTier } from './motion/getTier';
import { useLenisScroll } from './motion/useLenisScroll';

const ChugliHeading = lazy(() =>
  import('./sections/ChugliHeading').then((m) => ({ default: m.ChugliHeading })),
);
const Kahani = lazy(() => import('./sections/Kahani').then((m) => ({ default: m.Kahani })));
const Kaam = lazy(() => import('./sections/Kaam').then((m) => ({ default: m.Kaam })));
const Padhai = lazy(() => import('./sections/Padhai').then((m) => ({ default: m.Padhai })));
const Kitaabein = lazy(() =>
  import('./sections/Kitaabein').then((m) => ({ default: m.Kitaabein })),
);
const Tamge = lazy(() => import('./sections/Tamge').then((m) => ({ default: m.Tamge })));
const Playlist = lazy(() => import('./sections/Playlist').then((m) => ({ default: m.Playlist })));
const Pasand = lazy(() => import('./sections/Pasand').then((m) => ({ default: m.Pasand })));
const Khidki = lazy(() => import('./sections/Khidki').then((m) => ({ default: m.Khidki })));
const Raaste = lazy(() => import('./sections/Raaste').then((m) => ({ default: m.Raaste })));
const Footer = lazy(() => import('./sections/Footer').then((m) => ({ default: m.Footer })));
const NotFound = lazy(() => import('./sections/NotFound').then((m) => ({ default: m.NotFound })));

function SectionReserve({ bg, minHeight }: { bg: string; minHeight: string }) {
  return <div aria-hidden="true" style={{ backgroundColor: bg, minHeight }} />;
}

export default function App() {
  const [tier, setTier] = useState<PerfTier>('high');
  const [isNotFound, setIsNotFound] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const detected = getTier();
    setTier(detected);

    const html = document.documentElement;
    html.classList.add('js-ready', `tier-${detected}`);

    const path = window.location.pathname;
    if (path !== '/' && path !== '/index.html') {
      setIsNotFound(true);
    }

    // Idle prefetching of lazy sections below the hero
    const prefetch = () => {
      void import('./sections/ChugliHeading');
      void import('./sections/Kahani');
      void import('./sections/Kaam');
      void import('./sections/Padhai');
      void import('./sections/Kitaabein');
      void import('./sections/Tamge');
      void import('./sections/Playlist');
      void import('./sections/Pasand');
      void import('./sections/Khidki');
      void import('./sections/Raaste');
      void import('./sections/Footer');
    };

    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void) => number })
      .requestIdleCallback;
    if (typeof ric === 'function') {
      ric(prefetch);
    } else {
      window.setTimeout(prefetch, 600);
    }

    return () => {
      html.classList.remove(`tier-${detected}`);
    };
  }, []);

  useLenisScroll(tier);

  if (isNotFound) {
    return (
      <>
        <SpriteSheet />
        <Suspense fallback={<SectionReserve bg="#17205E" minHeight="100vh" />}>
          <NotFound />
        </Suspense>
      </>
    );
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:border-2 focus:border-[#1B1220] focus:bg-[#FFE45C] focus:px-4 focus:py-2 focus:font-baloo focus:font-extrabold focus:text-[#1B1220]"
      >
        {me.ui.skipToContent}
      </a>

      <SpriteSheet />
      <BuntingProgress />
      <Opening tier={tier} />
      <GlobalEffects tier={tier} />

      <main id="main-content">
        <Hero tier={tier} />

        <Suspense fallback={<SectionReserve bg="#7A1534" minHeight="520px" />}>
          <ChugliHeading tier={tier} />
        </Suspense>

        <Suspense fallback={<SectionReserve bg="#5D112A" minHeight="1400px" />}>
          <Kahani tier={tier} />
        </Suspense>

        <Suspense fallback={<SectionReserve bg="#00A6A6" minHeight="960px" />}>
          <Kaam tier={tier} />
        </Suspense>

        <Suspense fallback={<SectionReserve bg="#1D5C45" minHeight="860px" />}>
          <Padhai tier={tier} />
        </Suspense>

        <Suspense fallback={<SectionReserve bg="#D2551B" minHeight="780px" />}>
          <Kitaabein tier={tier} />
        </Suspense>

        <Suspense fallback={<SectionReserve bg="#3E5C8A" minHeight="760px" />}>
          <Tamge tier={tier} />
        </Suspense>

        <Suspense fallback={<SectionReserve bg="#5B2EFF" minHeight="740px" />}>
          <Playlist tier={tier} />
        </Suspense>

        <Suspense fallback={<SectionReserve bg="#FFE45C" minHeight="620px" />}>
          <Pasand tier={tier} />
        </Suspense>

        <Suspense fallback={<SectionReserve bg="#4A2E8C" minHeight="660px" />}>
          <Khidki tier={tier} />
        </Suspense>

        <Suspense fallback={<SectionReserve bg="#1F3BCC" minHeight="760px" />}>
          <Raaste tier={tier} />
        </Suspense>
      </main>

      <Suspense fallback={<SectionReserve bg="#E9DDC3" minHeight="200px" />}>
        <Footer tier={tier} />
      </Suspense>

      <DestinationBoard />
    </>
  );
}
