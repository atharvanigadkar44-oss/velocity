import {
  SiPorsche,
  SiLamborghini,
  SiFerrari,
  SiBmw,
  SiAudi,
  SiMclaren,
  SiBentley,
  SiAstonmartin,
  SiMaserati
} from 'react-icons/si';
import LogoLoop, { type LogoItem } from './react-bits/LogoLoop';

const MARQUE_LOGOS: LogoItem[] = [
  { node: <SiPorsche aria-hidden="true" />, title: 'Porsche' },
  { node: <SiLamborghini aria-hidden="true" />, title: 'Lamborghini' },
  { node: <SiFerrari aria-hidden="true" />, title: 'Ferrari' },
  { node: <SiBmw aria-hidden="true" />, title: 'BMW M' },
  {
    node: (
      <span className="font-mono-data text-[15px] tracking-[0.18em] uppercase text-[#A5A5A0] whitespace-nowrap">
        MERCEDES-AMG
      </span>
    ),
    title: 'Mercedes-AMG'
  },
  { node: <SiAudi aria-hidden="true" />, title: 'Audi Sport' },
  { node: <SiMclaren aria-hidden="true" />, title: 'McLaren' },
  { node: <SiBentley aria-hidden="true" />, title: 'Bentley' },
  { node: <SiAstonmartin aria-hidden="true" />, title: 'Aston Martin' },
  { node: <SiMaserati aria-hidden="true" />, title: 'Maserati' }
];

export default function MarquesBand() {
  return (
    <section
      id="marques"
      aria-label="Marques we work on"
      className="bg-[#111315] border-b border-[rgba(255,255,255,0.10)]"
    >
      <div className="mx-auto flex h-[120px] max-w-[1280px] flex-col justify-center px-4 md:px-8">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-mono-data text-[14px] uppercase tracking-[0.12em] text-[#C6A878]">
            MARQUES WE WORK ON
          </span>
          <span className="hidden sm:inline font-mono-data text-[14px] text-[#A5A5A0]">
            Independent specialist studio care
          </span>
        </div>

        <div className="velocity-logoloop relative w-full overflow-hidden">
          <LogoLoop
            logos={MARQUE_LOGOS}
            speed={68}
            direction="left"
            logoHeight={30}
            gap={56}
            hoverSpeed={0}
            labels="hover"
            fadeOut={false}
            muted={0.25}
            ariaLabel="Vehicle marques serviced in our studio"
          />
        </div>
      </div>
    </section>
  );
}
