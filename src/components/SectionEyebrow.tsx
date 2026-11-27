import { useEffect, useRef, useState } from 'react';
import SplitFlapText from './react-bits/SplitFlapText';

interface SectionEyebrowProps {
  label: string;
  className?: string;
}

export default function SectionEyebrow({ label, className = '' }: SectionEyebrowProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`mb-4 min-h-[22px] max-w-full overflow-hidden ${className}`}>
      {inView ? (
        <SplitFlapText
          text={label}
          tileStyle="minimal"
          textColor="#C6A878"
          fontSize={14}
          gap={1}
          padTo={label.length}
          flipsPerChar={3}
          flipDuration={0.07}
          stagger={0.025}
          charset="alpha"
          order="left"
          align="left"
          loop={false}
          intro
          className="font-mono-data uppercase"
        />
      ) : (
        <span className="font-mono-data text-[14px] uppercase tracking-[0.06em] text-[#C6A878]">{label}</span>
      )}
    </div>
  );
}
