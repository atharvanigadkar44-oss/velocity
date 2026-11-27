import { STUDIO_IMAGES, type StudioImage } from './images';

export interface BeforeAfterConfig {
  image: StudioImage;
  beforeLabel: string;
  afterLabel: string;
  caption: string;
  vehicleLabel: string;
}

// Replace `image` or provide separate `beforeImage` / `afterImage` studio captures before launch.
export const BEFORE_AFTER_DATA: BeforeAfterConfig = {
  image: STUDIO_IMAGES.beforeAfter,
  beforeLabel: 'Before: Uncorrected Clearcoat',
  afterLabel: 'After: Multi-Stage Polish & Ceramic',
  caption: 'Sample comparison. Replace with studio photos in beforeAfter.ts.',
  vehicleLabel: 'Porsche 911 GT3 RS | Sample Clearcoat Inspection'
};
