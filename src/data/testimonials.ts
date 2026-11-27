export interface StudioTestimonial {
  id: string;
  quote: string;
  vehicle: string;
  service: string;
  tag: string;
}

// Sample reviews: replace with verified client quotes before launch
export const TESTIMONIALS: StudioTestimonial[] = [
  {
    id: 'review-01',
    quote:
      'Every edge on the front bumper and hood was tucked cleanly with zero visible seams. After two track weekends, the gloss remains indistinguishable from factory delivery.',
    vehicle: 'Porsche 911 GT3 Owner',
    service: 'Full-Body PPF & Ceramic',
    tag: 'Sample review'
  },
  {
    id: 'review-02',
    quote:
      'Their inspection report documented clearcoat readings panel by panel before touching a polisher. The deep metallic flake returned without over-thinning the paint.',
    vehicle: 'Mercedes-AMG GT Owner',
    service: 'Two-Stage Paint Correction',
    tag: 'Sample review'
  },
  {
    id: 'review-03',
    quote:
      'Matte Alcantara bolsters and saddle leather were restored to an even factory satin without any oily residue. The cabin felt freshly built on pickup day.',
    vehicle: 'BMW M4 Competition Owner',
    service: 'Interior Luxury Care',
    tag: 'Sample review'
  }
];
