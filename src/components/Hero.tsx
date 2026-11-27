import { useEffect, useRef } from 'react';
import { STUDIO_IMAGES } from '../data/images';
import { useMediaQuery } from '../hooks/useMediaQuery';
import SplitFlapText from './react-bits/SplitFlapText';
import BlurText from './react-bits/BlurText';
import SafeImage from './SafeImage';

const HERO_SERVICES = [
  'CERAMIC COATING',
  'PAINT PROTECTION',
  'CAR WRAPPING',
  'DEEP DETAILING',
  'INTERIORS'
];

interface HeroProps {
  onMediaReady?: () => void;
}

export default function Hero({ onMediaReady }: HeroProps) {
  const isTablet = useMediaQuery('(min-width: 640px)');
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const bgRef = useRef<HTMLDivElement | null>(null);

  const boardFontSize = isDesktop ? 36 : isTablet ? 28 : 20;
  const boardGap = isDesktop ? 6 : isTablet ? 4 : 3;

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      if (!bgRef.current) return;
      const offset = Math.min(40, Math.max(0, window.scrollY * 0.08));
      bgRef.current.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateParallax);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-[clamp(640px,94svh,980px)] w-full flex-col justify-end overflow-hidden bg-[#090A0B] border-b border-[rgba(255,255,255,0.10)]"
    >
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
        aria-hidden="true"
      >
        <div className="hero-image-settle h-full w-full">
          <SafeImage
            image={STUDIO_IMAGES.hero}
            priority
            sizes="100vw"
            onLoaded={onMediaReady}
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* Single flat dark scrim ensuring >= 4.5:1 text contrast */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ backgroundColor: 'rgba(9, 10, 11, 0.58)' }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 pt-24 pb-24 md:px-8 md:pt-28 md:pb-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[1160px]">
            <div className="velocity-splitflap-board mb-5">
              <SplitFlapText
                words={HERO_SERVICES}
                padTo={16}
                tileStyle="board"
                tileColor="#17191B"
                textColor="#C6A878"
                tileRadius={0}
                depth={0.4}
                glare={0}
                order="left"
                align="left"
                charset="alpha"
                flipsPerChar={6}
                flipDuration={0.12}
                stagger={0.04}
                cycleDelay={3200}
                fontSize={boardFontSize}
                gap={boardGap}
                loop
                intro
              />
            </div>

            <h1 className="hero-heading text-[#F5F2EC] mb-5 sm:mb-6">
              <span className="block">BEYOND</span>
              <span className="block">DETAIL.</span>
              <span className="block sm:whitespace-nowrap">BEYOND ORDINARY.</span>
            </h1>

            <BlurText
              as="p"
              text="Precision paint correction, self-healing protection film, and ceramic armor engineered for high-marque vehicles."
              className="max-w-[600px] text-[17px] leading-[1.6] text-[#F5F2EC] mb-6 sm:mb-8"
              animateBy="words"
              direction="top"
              effect="blur"
              delay={45}
              stepDuration={0.3}
              blur={8}
              distance={22}
              trigger="load"
            />

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
              <a href="#booking" className="btn-primary w-full sm:w-auto">
                Book Appointment
              </a>
              <a href="#services" className="btn-secondary-link self-start sm:self-center">
                Explore Services
              </a>
            </div>
          </div>

          <a
            href="#marques"
            className="hidden md:inline-flex items-center font-mono-data text-[14px] uppercase tracking-[0.12em] text-[#C6A878] hover:text-[#F5F2EC] no-underline shrink-0 py-2"
          >
            Scroll to explore
          </a>
        </div>
      </div>
    </section>
  );
}
