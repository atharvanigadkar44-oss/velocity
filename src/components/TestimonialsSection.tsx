import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/testimonials';
import SectionEyebrow from './SectionEyebrow';

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  const handlePrev = () => {
    setIndex(prev => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setIndex(prev => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="studio-section bg-[#111315]">
      <div className="mx-auto max-w-[1280px] px-4 md:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionEyebrow label="OWNER FEEDBACK" />
            <h2 className="section-heading text-[#F5F2EC]">
              TRUST BUILT ON PERFECTION.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="inline-flex h-[44px] w-[44px] items-center justify-center border border-[rgba(255,255,255,0.16)] bg-[#17191B] text-[#F5F2EC] hover:border-[#C6A878] hover:text-[#C6A878] cursor-pointer"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="inline-flex h-[44px] w-[44px] items-center justify-center border border-[rgba(255,255,255,0.16)] bg-[#17191B] text-[#F5F2EC] hover:border-[#C6A878] hover:text-[#C6A878] cursor-pointer"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <article
          aria-live="polite"
          className="border border-[rgba(255,255,255,0.10)] bg-[#17191B] p-8 md:p-12"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(255,255,255,0.10)] pb-4">
            <span className="font-mono-data text-[14px] uppercase tracking-[0.08em] text-[#C6A878]">
              {current.tag}
            </span>
            <span className="font-mono-data text-[14px] text-[#A5A5A0]">
              {String(index + 1).padStart(2, '0')} / {String(TESTIMONIALS.length).padStart(2, '0')}
            </span>
          </div>

          <blockquote className="m-0 mb-8 max-w-[920px] text-[22px] md:text-[28px] leading-[1.4] text-[#F5F2EC]">
            "{current.quote}"
          </blockquote>

          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between border-t border-[rgba(255,255,255,0.10)] pt-5">
            <span className="font-display-heading text-[20px] text-[#F5F2EC]">
              {current.vehicle}
            </span>
            <span className="font-mono-data text-[14px] text-[#A5A5A0]">
              {current.service}
            </span>
          </div>
        </article>
      </div>
    </section>
  );
}
