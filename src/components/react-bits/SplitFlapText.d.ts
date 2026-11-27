import type { CSSProperties } from 'react';

export interface SplitFlapTextProps {
  words?: string[];
  text?: string;
  flipDuration?: number;
  stagger?: number;
  cycleDelay?: number;
  charset?: 'alpha' | 'alphanumeric' | 'numeric' | string;
  flipsPerChar?: number;
  tileColor?: string;
  textColor?: string;
  tileRadius?: number | string;
  gap?: number | string;
  fontSize?: number | string;
  loop?: boolean;
  padTo?: number;
  align?: 'left' | 'center' | 'right';
  intro?: boolean;
  glare?: number;
  depth?: number;
  order?: 'left' | 'right' | 'center' | 'random';
  tileStyle?: 'board' | 'minimal';
  className?: string;
  style?: CSSProperties;
  'aria-hidden'?: boolean;
}

declare function SplitFlapText(props: SplitFlapTextProps): React.ReactElement | null;
export default SplitFlapText;
