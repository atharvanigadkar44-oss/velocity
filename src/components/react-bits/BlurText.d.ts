import type { ElementType } from 'react';

export interface BlurTextProps {
  text?: string;
  delay?: number;
  className?: string;
  animateBy?: 'words' | 'chars';
  direction?: 'top' | 'bottom' | 'left' | 'right';
  threshold?: number;
  rootMargin?: string;
  stepDuration?: number;
  blur?: number;
  distance?: number;
  effect?: 'blur' | 'zoom' | 'tilt' | 'focus' | 'drift';
  staggerFrom?: 'start' | 'end' | 'center' | 'random';
  trigger?: 'view' | 'load' | 'hover' | 'click';
  loop?: boolean;
  loopDelay?: number;
  color?: string;
  fromColor?: string;
  focusOnHover?: boolean;
  as?: ElementType;
  onAnimationComplete?: () => void;
}

declare function BlurText(props: BlurTextProps): React.ReactElement | null;
export default BlurText;
