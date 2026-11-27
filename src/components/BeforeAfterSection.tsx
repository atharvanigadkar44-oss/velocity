import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { BEFORE_AFTER_DATA } from '../data/beforeAfter';
import { percentageFromPointer, stepSliderPercentage } from '../lib/beforeAfter';
import SafeImage from './SafeImage';
import SectionEyebrow from './SectionEyebrow';

export default function BeforeAfterSection() {
  const [percent, setPercent] = useState(50);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPercent(percentageFromPointer(clientX, rect.left, rect.width));
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button > 0) return;
    draggingRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromClientX(event.clientX);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(event.clientX);
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      // ignore if capture already released
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const next = stepSliderPercentage(percent, event.key, event.shiftKey);
    if (next !== null) {
      event.preventDefault();
      setPercent(next);
    }
  };

  return (
    <section id="transformation" className="studio-section bg-[#090A0B]">
      <div className="mx-auto max-w-[1280px] px-4 md:px-8">
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionEyebrow label="CLEARCOAT CORRECTION" />
            <h2 className="section-heading text-[#F5F2EC]">
              SEE THE TRANSFORMATION.
            </h2>
          </div>
          <p className="font-mono-data text-[14px] text-[#A5A5A0]">
            {BEFORE_AFTER_DATA.vehicleLabel}
          </p>
        </div>

        <div
          ref={trackRef}
          role="slider"
          tabIndex={0}
          aria-label="Before and after paint correction comparison"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          aria-valuetext={`${percent}% Before state revealed`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onKeyDown={onKeyDown}
          style={{ touchAction: 'pan-y' }}
          className="relative h-[340px] sm:h-[460px] lg:h-[540px] w-full select-none overflow-hidden border border-[rgba(255,255,255,0.10)] bg-[#111315] cursor-ew-resize"
        >
          {/* After layer (full crisp ceramic finish) */}
          <div className="absolute inset-0">
            <SafeImage
              image={BEFORE_AFTER_DATA.image}
              sizes="100vw"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Before layer (dulled, muted contrast simulating oxidized clearcoat before polish) */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              clipPath: `inset(0 ${100 - percent}% 0 0)`
            }}
          >
            <SafeImage
              image={BEFORE_AFTER_DATA.image}
              sizes="100vw"
              className="h-full w-full object-cover"
              style={{ filter: 'brightness(0.66) contrast(0.76) saturate(0.55)' }}
            />
          </div>

          {/* Labels */}
          <div className="pointer-events-none absolute left-4 top-4 bg-[#090A0B] border border-[rgba(255,255,255,0.15)] px-3 py-1.5 font-mono-data text-[14px] uppercase text-[#F5F2EC]">
            {BEFORE_AFTER_DATA.beforeLabel}
          </div>
          <div className="pointer-events-none absolute right-4 top-4 bg-[#090A0B] border border-[#C6A878] px-3 py-1.5 font-mono-data text-[14px] uppercase text-[#C6A878]">
            {BEFORE_AFTER_DATA.afterLabel}
          </div>

          {/* Divider line & square drag handle */}
          <div
            className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-[#C6A878]"
            style={{ left: `${percent}%`, transform: 'translateX(-1px)' }}
          >
            <div className="absolute top-1/2 left-1/2 flex h-[44px] w-[44px] -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-[#C6A878] bg-[#090A0B] text-[#C6A878]">
              <MoveHorizontal size={18} aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono-data text-[14px] text-[#A5A5A0]">
            {BEFORE_AFTER_DATA.caption}
          </p>
          <div className="flex items-center gap-4 font-mono-data text-[14px]">
            <span className="text-[#A5A5A0]">Split: {percent}%</span>
            <button
              type="button"
              onClick={() => setPercent(50)}
              className="border border-[rgba(255,255,255,0.16)] bg-[#111315] px-3 py-1.5 min-h-[40px] text-[#F5F2EC] hover:border-[#C6A878] hover:text-[#C6A878] cursor-pointer"
            >
              Reset 50%
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
