import { useRef } from 'react';
import { STUDIO_STATS, type StudioStat } from '../data/stats';
import { useCountUp } from '../hooks/useCountUp';
import SectionEyebrow from './SectionEyebrow';

function StatCell({ stat, hasLeftRule }: { stat: StudioStat; hasLeftRule: boolean }) {
  const cellRef = useRef<HTMLDivElement | null>(null);
  const current = useCountUp(stat.value, cellRef, 1300);

  return (
    <div
      ref={cellRef}
      className={`py-8 px-2 sm:px-6 ${
        hasLeftRule ? 'md:border-l border-t md:border-t-0 border-[rgba(255,255,255,0.10)]' : ''
      }`}
    >
      <div className="font-mono-data text-[40px] lg:text-[48px] font-medium leading-none text-[#F5F2EC] mb-3">
        {current.toLocaleString('en-US')}
        <span className="text-[#C6A878]">{stat.suffix}</span>
      </div>
      <div className="font-mono-data text-[14px] uppercase tracking-[0.08em] text-[#A5A5A0]">
        {stat.label}
      </div>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section id="figures" className="studio-section bg-[#090A0B]">
      <div className="mx-auto max-w-[1280px] px-4 md:px-8">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <SectionEyebrow label="BY THE NUMBERS" className="mb-0" />
          <span className="font-mono-data text-[14px] text-[#A5A5A0]">
            Sample figures, edit before launch
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 border-t border-b border-[rgba(255,255,255,0.10)]">
          {STUDIO_STATS.map((stat, idx) => (
            <StatCell key={stat.id} stat={stat} hasLeftRule={idx > 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
