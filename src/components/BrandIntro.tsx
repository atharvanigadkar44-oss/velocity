import { STUDIO_IMAGES } from '../data/images';
import DitherVeil from './react-bits/DitherVeil';
import ScrollReveal from './react-bits/ScrollReveal';
import SafeImage from './SafeImage';
import SectionEyebrow from './SectionEyebrow';

export default function BrandIntro() {
  return (
    <section id="about" className="studio-section bg-[#090A0B]">
      <div className="mx-auto max-w-[1280px] px-4 md:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12 items-start">
          <div className="lg:col-span-6">
            <SectionEyebrow label="ABOUT THE STUDIO" />

            <h2 className="section-heading text-[#F5F2EC] mb-8">
              PERFECTION IS IN THE DETAILS.
            </h2>

            <div className="mb-8 border-t border-b border-[rgba(255,255,255,0.10)] py-6">
              <ScrollReveal
                as="p"
                effect="fade"
                enableBlur
                baseOpacity={0.22}
                blurStrength={3}
                baseRotation={0}
                stagger={0.03}
                containerClassName="my-0"
                textClassName="font-sans text-[20px] md:text-[24px] font-normal leading-[1.45] text-[#F5F2EC]"
              >
                Every panel enters under calibrated inspection lighting, measured down to the micron before a pad or blade ever touches factory clearcoat.
              </ScrollReveal>
            </div>

            <p className="text-[17px] leading-[1.6] text-[#A5A5A0] mb-8 max-w-[540px]">
              Velocity Auto Studio operates dedicated climate-controlled bays built specifically for clearcoat restoration, full-body optical film wrapping, and long-horizon surface preservation.
            </p>

            <div className="grid grid-cols-2 gap-6 border-t border-[rgba(255,255,255,0.10)] pt-6 max-w-[440px]">
              <div>
                <span className="block font-mono-data text-[14px] uppercase tracking-[0.08em] text-[#A5A5A0] mb-1">
                  Founded
                </span>
                <span className="font-mono-data text-[15px] uppercase text-[#C6A878]">
                  EST. PLACEHOLDER
                </span>
              </div>
              <div>
                <span className="block font-mono-data text-[14px] uppercase tracking-[0.08em] text-[#A5A5A0] mb-1">
                  Location
                </span>
                <span className="font-mono-data text-[15px] uppercase text-[#C6A878]">
                  STUDIO, CITY
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative">
              <div
                data-testid="brand-dither-panel"
                className="relative h-[440px] sm:h-[520px] w-full border border-[rgba(255,255,255,0.10)] bg-[#111315]"
              >
                <DitherVeil
                  src={STUDIO_IMAGES.introDither.url}
                  fit="cover"
                  pattern="floyd"
                  pixelSize={2}
                  levels={3}
                  inkColor="#090A0B"
                  paperColor="#C6A878"
                  brightness={0.26}
                  contrast={1.05}
                  revealRadius={190}
                  softness={0.55}
                  linger={0.9}
                  clickBurst
                />
                <span className="pointer-events-none absolute left-4 top-4 bg-[#090A0B]/90 px-3 py-1 font-mono-data text-[14px] uppercase tracking-[0.08em] text-[#C6A878] border border-[rgba(255,255,255,0.10)]">
                  Inspect clearcoat depth
                </span>
              </div>

              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-8 sm:-left-8 w-full sm:w-[260px] border border-[rgba(255,255,255,0.10)] bg-[#17191B] p-2">
                <SafeImage
                  image={STUDIO_IMAGES.introCraft}
                  sizes="260px"
                  className="h-[190px] w-full object-cover"
                />
                <div className="pt-2 px-1 flex items-center justify-between font-mono-data text-[14px] text-[#A5A5A0]">
                  <span>BAY 01</span>
                  <span className="text-[#C6A878]">CORRECTION</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
