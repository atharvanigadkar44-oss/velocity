import { STUDIO_IMAGES, type StudioImage } from './images';

export interface WorkGalleryItem {
  id: string;
  carModel: string;
  service: string;
  image: StudioImage;
  span: 'wide' | 'tall' | 'standard';
  useDitherVeil?: boolean;
}

export const WORK_GALLERY: WorkGalleryItem[] = [
  {
    id: 'work-01',
    carModel: 'BMW M4 Coupe',
    service: 'Full Satin PPF & Ceramic Topcoat',
    image: STUDIO_IMAGES.workDither,
    span: 'wide',
    useDitherVeil: true
  },
  {
    id: 'work-02',
    carModel: 'Porsche 911 GT3',
    service: 'Forged Wheel & Ceramic Brake Armor',
    image: STUDIO_IMAGES.workWheel,
    span: 'tall'
  },
  {
    id: 'work-03',
    carModel: 'Ferrari Roma',
    service: 'Aniline Leather & Cockpit Conditioning',
    image: STUDIO_IMAGES.workInterior,
    span: 'standard'
  },
  {
    id: 'work-04',
    carModel: 'Porsche 718 Cayman',
    service: 'Optical Headlight Film & Bumper Wrap',
    image: STUDIO_IMAGES.workHeadlight,
    span: 'standard'
  },
  {
    id: 'work-05',
    carModel: 'Mercedes-AMG C63',
    service: 'High-Temperature Caliper & Rim Seal',
    image: STUDIO_IMAGES.workForged,
    span: 'standard'
  },
  {
    id: 'work-06',
    carModel: 'BMW M8 Gran Coupe',
    service: 'Two-Stage Gloss Correction',
    image: STUDIO_IMAGES.workBmwFront,
    span: 'standard'
  },
  {
    id: 'work-07',
    carModel: 'Audi RS e-tron GT',
    service: 'UV Clearcoat Sealing & Glass Hydrophobic',
    image: STUDIO_IMAGES.workClearcoat,
    span: 'standard'
  },
  {
    id: 'work-08',
    carModel: 'Ferrari 296 GTB',
    service: 'Seamless Fender Crest PPF Installation',
    image: STUDIO_IMAGES.workFerrariShield,
    span: 'standard'
  },
  {
    id: 'work-09',
    carModel: 'Porsche 911 Turbo S',
    service: 'Climate-Controlled Curing & Delivery',
    image: STUDIO_IMAGES.workWorkshop,
    span: 'wide'
  }
];
