import { Check } from 'lucide-react';
import { PRICING_TIERS } from '../data/pricing';
import PixelCard from './react-bits/PixelCard';
import SectionEyebrow from './SectionEyebrow';

interface PricingSectionProps {
  onSelectPackage?: (serviceOption: string) => void;
}

export default function PricingSection({ onSelectPackage }: PricingSectionProps) {
  const handleSelect = (serviceOption: string) => {
    onSelectPackage?.(serviceOption);
    const bookingEl = document.getElementById('booking');
    if (bookingEl) bookingEl.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="studio-section bg-[#090A0B]">
      <div className="mx-auto max-w-[1280px] px-4 md:px-8">
        <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionEyebrow label="PROTECTION PACKAGES" />
            <h2 className="section-heading text-[#F5F2EC]">
              INVEST IN PERFECTION.
            </h2>
          </div>
          <p className="max-w-[380px] text-[17px] leading-[1.6] text-[#A5A5A0]">
            Transparent scope per bay reservation. Final quotes follow paint inspection.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier, index) => (
            <PixelCard
              key={tier.id}
              radius={0}
              colors={['#C6A878', '#A5A5A0', '#F5F2EC']}
              glowColor="#C6A878"
              glow={tier.featured ? 0.28 : 0.14}
              opacity={tier.featured ? 0.18 : 0.24}
              fade={0.72}
              gap={7}
              pixelSize={2}
              speed={26}
              trigger={tier.featured ? 'always' : 'hover'}
              introDelay={index * 120}
              className={`velocity-pixel-card ${tier.featured ? 'velocity-pixel-card--featured' : ''}`}
            >
              <div className="flex h-full w-full flex-col justify-between p-7 md:p-8">
                <div>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="font-mono-data text-[14px] uppercase text-[#A5A5A0]">
                      {tier.turnaround}
                    </span>
                    {tier.badge && (
                      <span className="font-mono-data text-[14px] uppercase tracking-[0.06em] text-[#C6A878]">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display-heading text-[28px] text-[#F5F2EC] mb-4">
                    {tier.name}
                  </h3>

                  <div className="border-t border-b border-[rgba(255,255,255,0.10)] py-4 mb-5">
                    <div className="font-mono-data text-[34px] font-medium text-[#F5F2EC] leading-none">
                      {tier.price}
                    </div>
                    <div className="mt-2 font-mono-data text-[14px] text-[#A5A5A0]">
                      {tier.priceNote}
                    </div>
                  </div>

                  <p className="text-[16px] leading-[1.55] text-[#A5A5A0] mb-6">
                    {tier.summary}
                  </p>

                  <ul className="space-y-3 mb-8 list-none p-0 m-0">
                    {tier.features.map(feat => (
                      <li key={feat} className="flex items-start gap-3 text-[15px] leading-[1.5] text-[#F5F2EC]">
                        <Check size={17} className="mt-1 shrink-0 text-[#C6A878]" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelect(tier.serviceOption)}
                  className={tier.featured ? 'btn-ember w-full' : 'btn-primary w-full'}
                >
                  Book Now
                </button>
              </div>
            </PixelCard>
          ))}
        </div>
      </div>
    </section>
  );
}
