import { SHOWROOM_ITEMS } from '../data/showroom';
import { useMediaQuery } from '../hooks/useMediaQuery';
import FlexCarousel from './react-bits/FlexCarousel';
import SectionEyebrow from './SectionEyebrow';

export default function ShowroomSection() {
  const isDesktop = useMediaQuery('(min-width: 768px)');

  return (
    <section id="showroom" className="studio-section bg-[#111315]">
      <div className="mx-auto max-w-[1280px] px-4 md:px-8 mb-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionEyebrow label="THE SHOWROOM" />
            <h2 className="section-heading text-[#F5F2EC]">
              ENGINEERED TO BE ADMIRED.
            </h2>
          </div>
          <p className="font-mono-data text-[14px] text-[#A5A5A0]">
            Drag, scroll horizontally, or click any vehicle to inspect.
          </p>
        </div>
      </div>

      <div
        data-testid="showroom-carousel"
        className="velocity-carousel relative w-full border-t border-b border-[rgba(255,255,255,0.10)] bg-[#090A0B]"
        style={{ height: isDesktop ? '560px' : '420px' }}
      >
        <FlexCarousel
          items={SHOWROOM_ITEMS}
          preset="liquid"
          intro="rise"
          cardHeight={0.54}
          gap={16}
          radius={0}
          fit="landscape"
          squeeze={0.18}
          focusOnClick
          captions
          captureWheel={false}
        />
      </div>
    </section>
  );
}
