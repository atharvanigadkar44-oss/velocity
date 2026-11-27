export interface PricingTier {
  id: string;
  name: string;
  price: string;
  priceNote: string;
  turnaround: string;
  featured: boolean;
  badge?: string;
  summary: string;
  features: string[];
  serviceOption: string;
}

// Placeholder pricing: replace currency values and scope before launch
export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'essential',
    name: 'Essential Care',
    price: '₹ 00,000',
    priceNote: 'Placeholder price',
    turnaround: '1 Studio Day',
    featured: false,
    summary: 'Deep decontamination, single-stage gloss enhancement, and durable hydrophobic sealant.',
    serviceOption: 'Precision Detailing',
    features: [
      'pH-neutral snow foam & iron decontamination',
      'Single-stage machine gloss enhancement',
      '6-month ceramic spray sealant',
      'Full interior vacuum, leather wipe & glass polish'
    ]
  },
  {
    id: 'signature',
    name: 'Signature Detail',
    price: '₹ 00,000',
    priceNote: 'Placeholder price',
    turnaround: '3 Studio Days',
    featured: true,
    badge: 'Most booked',
    summary: 'Multi-stage paint correction paired with high-solids ceramic armor across paintwork and wheels.',
    serviceOption: 'Ceramic Coating',
    features: [
      'Paint thickness mapping across every panel',
      'Two-stage swirl & defect correction',
      '9H multi-layer ceramic coating on paint & trim',
      'Wheel face ceramic seal & deep leather conditioning'
    ]
  },
  {
    id: 'ultimate',
    name: 'Ultimate Protection',
    price: '₹ 00,000',
    priceNote: 'Placeholder price',
    turnaround: '5 to 7 Studio Days',
    featured: false,
    summary: 'Full-body wrapped optical PPF with zero exposed seams, sealed in ceramic topcoat.',
    serviceOption: 'Paint Protection Film',
    features: [
      'Full-body self-healing gloss or stealth PPF',
      'Wrapped panel edges & disassembled trim lines',
      'PPF-specific ceramic topcoat on film & glass',
      'Annual inspection & studio maintenance wash'
    ]
  }
];
