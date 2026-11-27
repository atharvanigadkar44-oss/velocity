import { useEffect, useState, type RefObject } from 'react';

export function useCountUp(
  target: number,
  ref: RefObject<HTMLElement | null>,
  durationMs = 1400
): number {
  const prefersReduced =
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

  const [value, setValue] = useState<number>(() => (prefersReduced ? target : 0));

  useEffect(() => {
    if (prefersReduced) {
      setValue(target);
      return;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setValue(target);
      return;
    }

    let rafId = 0;
    let started = false;

    const startAnimation = () => {
      if (started) return;
      started = true;
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / durationMs);
        const eased = 1 - Math.pow(1 - t, 3);
        setValue(Math.round(target * eased));
        if (t < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setValue(target);
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, ref, durationMs, prefersReduced]);

  return value;
}
