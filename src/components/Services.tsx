import { SERVICES } from '../data/services';
import SpotlightCard from './react-bits/SpotlightCard';
import Magnet from './react-bits/Magnet';
import SafeImage from './SafeImage';
import SectionEyebrow from './SectionEyebrow';

interface ServicesProps {
  onSelectService?: (serviceTitle: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const handleSelect = (title: string) => {
    onSelectService?.(title);
    const target = document.getElementById('booking');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="studio-section bg-[#111315]">
      <div className="mx-auto max-w-[1280px] px-4 md:px-8">
        <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionEyebrow label="STUDIO CAPABILITIES" />
            <h2 className="section-heading text-[#F5F2EC]">
              CRAFTED FOR AUTOMOTIVE EXCELLENCE.
            </h2>
          </div>
          <p className="max-w-[380px] text-[17px] leading-[1.6] text-[#A5A5A0]">
            Six core disciplines executed in dedicated dust-controlled bays.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(service => (
            <Magnet
              key={service.id}
              padding={36}
              magnetStrength={5}
              maxOffset={5}
              tilt={1.6}
              scale={1}
              wrapperClassName="w-full h-full block"
              innerClassName="w-full h-full"
              style={{ display: 'block', width: '100%' }}
            >
              <SpotlightCard
                spotlightColor="#C6A878"
                intensity={0.14}
                spotlightSize={240}
                borderGlow={0.5}
                proximity={80}
                className="velocity-spotlight-card"
              >
                <article className="flex h-full flex-col justify-between bg-[#17191B]">
                  <div>
                    <div className="relative h-[220px] w-full overflow-hidden border-b border-[rgba(255,255,255,0.10)]">
                      <SafeImage
                        image={service.image}
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="font-mono-data text-[14px] text-[#C6A878]">
                          {service.code}
                        </span>
                        <span className="font-mono-data text-[14px] uppercase text-[#A5A5A0]">
                          Studio Spec
                        </span>
                      </div>
                      <h3 className="font-display-heading text-[24px] text-[#F5F2EC] mb-3">
                        {service.title}
                      </h3>
                      <p className="text-[16px] leading-[1.55] text-[#A5A5A0]">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-[rgba(255,255,255,0.10)] px-6 py-4 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => handleSelect(service.title)}
                      className="btn-secondary-link text-[14px]"
                    >
                      Book {service.title}
                    </button>
                  </div>
                </article>
              </SpotlightCard>
            </Magnet>
          ))}
        </div>
      </div>
    </section>
  );
}
