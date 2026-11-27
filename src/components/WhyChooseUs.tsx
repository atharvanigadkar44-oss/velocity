import { WHY_CHOOSE_US } from '../data/whyChooseUs';
import SectionEyebrow from './SectionEyebrow';

export default function WhyChooseUs() {
  return (
    <section id="standards" className="studio-section bg-[#111315]">
      <div className="mx-auto max-w-[1280px] px-4 md:px-8">
        <div className="mb-12">
          <SectionEyebrow label="STUDIO STANDARDS" />
          <h2 className="section-heading text-[#F5F2EC]">
            PRECISION. PASSION. PERFECTION.
          </h2>
        </div>

        <div className="border-t border-[rgba(255,255,255,0.10)]">
          {WHY_CHOOSE_US.map(row => (
            <div
              key={row.number}
              className="grid grid-cols-1 gap-4 border-b border-[rgba(255,255,255,0.10)] py-8 md:grid-cols-12 md:items-baseline md:gap-8"
            >
              <div className="md:col-span-2">
                <span className="font-mono-data text-[16px] text-[#C6A878]">{row.number}</span>
              </div>
              <div className="md:col-span-4">
                <h3 className="font-display-heading text-[26px] md:text-[30px] text-[#F5F2EC]">
                  {row.title}
                </h3>
              </div>
              <div className="md:col-span-6">
                <p className="text-[17px] leading-[1.6] text-[#A5A5A0]">{row.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
