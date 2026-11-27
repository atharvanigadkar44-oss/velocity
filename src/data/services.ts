import { STUDIO_IMAGES, type StudioImage } from './images';

export interface StudioService {
  id: string;
  code: string;
  title: string;
  description: string;
  image: StudioImage;
}

export const SERVICES: StudioService[] = [
  {
    id: 'ceramic-coating',
    code: '01',
    title: 'Ceramic Coating',
    description: '9H nano-ceramic armor with hydrophobic depth, UV defense, and mirror clarity.',
    image: STUDIO_IMAGES.serviceCeramic
  },
  {
    id: 'paint-protection-film',
    code: '02',
    title: 'Paint Protection Film',
    description: 'Self-healing optical urethane shields tailored for rock chips, road debris, and abrasion.',
    image: STUDIO_IMAGES.servicePpf
  },
  {
    id: 'precision-detailing',
    code: '03',
    title: 'Precision Detailing',
    description: 'Multi-stage paint correction restoring factory clearcoat depth free of swirls or haze.',
    image: STUDIO_IMAGES.serviceDetailing
  },
  {
    id: 'custom-car-wrapping',
    code: '04',
    title: 'Custom Car Wrapping',
    description: 'Bespoke color shifts, satin stealth transformations, and architectural chrome deletes.',
    image: STUDIO_IMAGES.serviceWrapping
  },
  {
    id: 'interior-luxury-care',
    code: '05',
    title: 'Interior Luxury Care',
    description: 'Deep leather nourishment, Alcantara restoration, and matte satin trim sealing.',
    image: STUDIO_IMAGES.serviceInterior
  },
  {
    id: 'performance-upgrades',
    code: '06',
    title: 'Performance Upgrades',
    description: 'Carbon fiber aero installation, forged wheel ceramic armor, and caliper refinishing.',
    image: STUDIO_IMAGES.servicePerformance
  }
];
