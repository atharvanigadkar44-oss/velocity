import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { WORK_GALLERY } from '../data/gallery';
import DitherVeil from './react-bits/DitherVeil';
import ScrollReveal from './react-bits/ScrollReveal';
import SafeImage from './SafeImage';
import SectionEyebrow from './SectionEyebrow';

export default function WorkGallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedIndex !== null) {
      lastFocusedRef.current = document.activeElement as HTMLElement | null;
      if (!dialog.open) {
        dialog.showModal();
      }
      closeButtonRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
      lastFocusedRef.current?.focus();
    }
  }, [selectedIndex]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        setSelectedIndex(prev => (prev === null ? 0 : (prev + 1) % WORK_GALLERY.length));
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setSelectedIndex(prev =>
          prev === null ? 0 : (prev - 1 + WORK_GALLERY.length) % WORK_GALLERY.length
        );
      } else if (event.key === 'Escape') {
        event.preventDefault();
        setSelectedIndex(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex]);

  const activeItem = selectedIndex !== null ? WORK_GALLERY[selectedIndex] : null;

  return (
    <section id="work" className="studio-section bg-[#090A0B] pb-0 md:pb-0">
      <div className="mx-auto max-w-[1280px] px-4 md:px-8 mb-12">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionEyebrow label="PORTFOLIO ARCHIVE" />
            <h2 className="section-heading text-[#F5F2EC]">
              THE ART OF AUTOMOTIVE PERFECTION.
            </h2>
          </div>
          <p className="max-w-[360px] text-[17px] leading-[1.6] text-[#A5A5A0]">
            Selected studio commissions. Select any panel to inspect full frame.
          </p>
        </div>
      </div>

      {/* Edge-to-edge asymmetric 0-gap grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-[rgba(255,255,255,0.10)]">
        {WORK_GALLERY.map((item, idx) => {
          const spanClass =
            item.span === 'wide'
              ? 'sm:col-span-2 lg:col-span-2 h-[320px] sm:h-[380px] lg:h-[420px]'
              : item.span === 'tall'
                ? 'lg:row-span-2 h-[320px] sm:h-[380px] lg:h-[840px]'
                : 'h-[320px] sm:h-[380px] lg:h-[420px]';

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`Inspect ${item.carModel}, ${item.service}`}
              className={`group relative flex w-full flex-col justify-end overflow-hidden border-r border-b border-[rgba(255,255,255,0.10)] bg-[#111315] text-left cursor-pointer ${spanClass}`}
            >
              <div className="absolute inset-0 overflow-hidden">
                {item.useDitherVeil ? (
                  <div className="h-full w-full" data-testid="work-dither-tile">
                    <DitherVeil
                      src={item.image.url}
                      fit="cover"
                      pattern="atkinson"
                      pixelSize={2}
                      levels={3}
                      inkColor="#090A0B"
                      paperColor="#C6A878"
                      brightness={0.32}
                      contrast={1.08}
                      revealRadius={170}
                      softness={0.5}
                      linger={0.8}
                      clickBurst={false}
                    />
                  </div>
                ) : (
                  <SafeImage
                    image={item.image}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                )}
              </div>

              <div className="relative z-10 w-full bg-[#090A0B] border-t border-[rgba(255,255,255,0.10)] px-5 py-4 flex items-center justify-between gap-4">
                <div>
                  <ScrollReveal
                    as="span"
                    mode="enter"
                    enableBlur={false}
                    baseRotation={0}
                    baseOpacity={0.35}
                    duration={0.45}
                    stagger={0.03}
                    containerClassName="my-0 block"
                    textClassName="font-display-heading text-[18px] leading-[1.15] font-bold text-[#F5F2EC]"
                  >
                    {item.carModel}
                  </ScrollReveal>
                  <span className="mt-1 block font-mono-data text-[14px] text-[#A5A5A0]">
                    {item.service}
                  </span>
                </div>
                <span className="font-mono-data text-[14px] text-[#C6A878] shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Native accessible modal dialog lightbox */}
      <dialog
        ref={dialogRef}
        aria-label={activeItem ? `${activeItem.carModel} gallery view` : 'Gallery lightbox'}
        onCancel={event => {
          event.preventDefault();
          setSelectedIndex(null);
        }}
        onClick={event => {
          if (event.target === dialogRef.current) setSelectedIndex(null);
        }}
        className="m-auto max-h-[92vh] w-[min(96vw,1080px)] border border-[rgba(255,255,255,0.18)] bg-[#090A0B] p-0 text-[#F5F2EC] backdrop:bg-[#090A0B]/90"
      >
        <AnimatePresence mode="wait">
          {activeItem && selectedIndex !== null && (
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col"
            >
              <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.10)] px-5 py-4">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="font-display-heading text-[22px] text-[#F5F2EC]">
                    {activeItem.carModel}
                  </span>
                  <span className="font-mono-data text-[14px] text-[#C6A878]">
                    {activeItem.service}
                  </span>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close gallery lightbox"
                  className="inline-flex h-[44px] w-[44px] items-center justify-center border border-[rgba(255,255,255,0.18)] bg-[#111315] text-[#F5F2EC] hover:border-[#C6A878] cursor-pointer"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              <div className="relative bg-[#111315] h-[min(62vh,580px)] w-full overflow-hidden">
                <SafeImage
                  image={activeItem.image}
                  sizes="96vw"
                  className="h-full w-full object-contain bg-[#090A0B]"
                />
              </div>

              <div className="flex items-center justify-between border-t border-[rgba(255,255,255,0.10)] px-5 py-4">
                <span className="font-mono-data text-[14px] text-[#A5A5A0]">
                  {String(selectedIndex + 1).padStart(2, '0')} / {String(WORK_GALLERY.length).padStart(2, '0')}
                </span>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex - 1 + WORK_GALLERY.length) % WORK_GALLERY.length)
                    }
                    aria-label="Previous work photo"
                    className="inline-flex h-[44px] items-center gap-2 border border-[rgba(255,255,255,0.18)] bg-[#17191B] px-4 font-mono-data text-[14px] uppercase text-[#F5F2EC] hover:border-[#C6A878] hover:text-[#C6A878] cursor-pointer"
                  >
                    <ChevronLeft size={16} aria-hidden="true" />
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex((selectedIndex + 1) % WORK_GALLERY.length)}
                    aria-label="Next work photo"
                    className="inline-flex h-[44px] items-center gap-2 border border-[rgba(255,255,255,0.18)] bg-[#17191B] px-4 font-mono-data text-[14px] uppercase text-[#F5F2EC] hover:border-[#C6A878] hover:text-[#C6A878] cursor-pointer"
                  >
                    Next
                    <ChevronRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </dialog>
    </section>
  );
}
