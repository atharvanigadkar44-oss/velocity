import type { ElementType, ReactNode, RefObject } from 'react';

export interface ScrollRevealProps {
  children?: ReactNode;
  scrollContainerRef?: RefObject<HTMLElement | null>;
  enableBlur?: boolean;
  baseOpacity?: number;
  baseRotation?: number;
  blurStrength?: number;
  baseOffset?: number;
  stagger?: number;
  smoothing?: number;
  splitBy?: 'words' | 'chars' | 'lines';
  effect?: 'fade' | 'rise' | 'flip' | 'scale';
  mode?: 'scrub' | 'enter';
  duration?: number;
  highlightColor?: string;
  containerClassName?: string;
  textClassName?: string;
  rotationEnd?: string;
  wordAnimationEnd?: string;
  as?: ElementType;
}

declare function ScrollReveal(props: ScrollRevealProps): React.ReactElement | null;
export default ScrollReveal;
