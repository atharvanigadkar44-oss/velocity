export interface StudioImage {
  id: string;
  url: string;
  alt: string;
  credit: string;
  sourceUrl: string;
  width: number;
  height: number;
  objectPosition: string;
}

const unsplashUrl = (photoId: string, width = 1400) =>
  `https://images.unsplash.com/${photoId}?w=${width}&q=80&auto=format&fit=crop`;

export const buildSrcSet = (url: string, widths: number[] = [640, 1000, 1600]): string =>
  widths
    .map(w => {
      const updated = url.includes('?w=') ? url.replace(/w=\d+/, `w=${w}`) : `${url}?w=${w}&q=80&auto=format&fit=crop`;
      return `${updated} ${w}w`;
    })
    .join(', ');

export const STUDIO_IMAGES: Record<string, StudioImage> = {
  hero: {
    id: 'hero',
    url: unsplashUrl('photo-1580274455191-1c62238fa333', 1800),
    alt: 'Black Porsche 911 GT3 RS finished in high-gloss ceramic protection on dark asphalt',
    credit: 'Unsplash Photographer',
    sourceUrl: 'https://unsplash.com/photos/photo-1580274455191-1c62238fa333',
    width: 1800,
    height: 1125,
    objectPosition: '50% 54%'
  },
  introDither: {
    id: 'introDither',
    url: unsplashUrl('photo-1777639474564-ada980fb3a83', 1200),
    alt: 'Black Porsche 911 under controlled studio inspection lighting',
    credit: 'Unsplash Photographer',
    sourceUrl: 'https://unsplash.com/photos/photo-1777639474564-ada980fb3a83',
    width: 1000,
    height: 1250,
    objectPosition: '50% 50%'
  },
  introCraft: {
    id: 'introCraft',
    url: unsplashUrl('photo-1708805282706-f44730b7e527', 900),
    alt: 'Detailing specialist machine polishing a black vehicle clearcoat in the studio bay',
    credit: 'Unsplash Photographer',
    sourceUrl: 'https://unsplash.com/photos/photo-1708805282706-f44730b7e527',
    width: 900,
    height: 1100,
    objectPosition: '50% 45%'
  },
  serviceCeramic: {
    id: 'serviceCeramic',
    url: unsplashUrl('photo-1675154831409-bfd5f3f59db4', 1000),
    alt: 'Deep reflective ceramic coated sports coupe bodywork in dark lighting',
    credit: 'Unsplash Photographer',
    sourceUrl: 'https://unsplash.com/photos/photo-1675154831409-bfd5f3f59db4',
    width: 1000,
    height: 750,
    objectPosition: '50% 55%'
  },
  servicePpf: {
    id: 'servicePpf',
    url: unsplashUrl('photo-1579103030478-73622ce5c241', 1000),
    alt: 'Front fender and hood contour protected by optically clear paint protection film',
    credit: 'Unsplash Photographer',
    sourceUrl: 'https://unsplash.com/photos/photo-1579103030478-73622ce5c241',
    width: 1000,
    height: 750,
    objectPosition: '50% 50%'
  },
  serviceDetailing: {
    id: 'serviceDetailing',
    url: unsplashUrl('photo-1607860108855-64acf2078ed9', 1000),
    alt: 'Paint correction and studio foam wash preparation inside detailing bay',
    credit: 'Unsplash Photographer',
    sourceUrl: 'https://unsplash.com/photos/photo-1607860108855-64acf2078ed9',
    width: 1000,
    height: 750,
    objectPosition: '50% 50%'
  },
  serviceWrapping: {
    id: 'serviceWrapping',
    url: unsplashUrl('photo-1786245132953-a46bcd38a657', 1000),
    alt: 'Satin stealth wrapped performance coupe parked in low-key architectural light',
    credit: 'Unsplash Photographer',
    sourceUrl: 'https://unsplash.com/photos/photo-1786245132953-a46bcd38a657',
    width: 1000,
    height: 750,
    objectPosition: '50% 55%'
  },
  serviceInterior: {
    id: 'serviceInterior',
    url: unsplashUrl('photo-1691737832556-37c88de0bfb0', 1000),
    alt: 'Restored luxury cockpit leather upholstery, steering wheel, and trim surfaces',
    credit: 'Unsplash Photographer',
    sourceUrl: 'https://unsplash.com/photos/photo-1691737832556-37c88de0bfb0',
    width: 1000,
    height: 750,
    objectPosition: '50% 50%'
  },
  servicePerformance: {
    id: 'servicePerformance',
    url: unsplashUrl('photo-1637004732258-4b792ce8f474', 1000),
    alt: 'Carbon fiber aerodynamic rear wing and precision trimmed exterior package',
    credit: 'Unsplash Photographer',
    sourceUrl: 'https://unsplash.com/photos/photo-1637004732258-4b792ce8f474',
    width: 1000,
    height: 750,
    objectPosition: '50% 50%'
  },
  beforeAfter: {
    id: 'beforeAfter',
    url: unsplashUrl('photo-1755594535354-ee1943f231b5', 1400),
    alt: 'Black Porsche 911 GT3 RS rear quarter clearcoat paint correction comparison',
    credit: 'Unsplash Photographer',
    sourceUrl: 'https://unsplash.com/photos/photo-1755594535354-ee1943f231b5',
    width: 1400,
    height: 840,
    objectPosition: '50% 55%'
  },
  showroomFerrari: {
    id: 'showroomFerrari',
    url: unsplashUrl('photo-1583121274602-3e2820c69888', 1200),
    alt: 'Ferrari LaFerrari after full ceramic sealing and gloss inspection',
    credit: 'Joshua Koblin',
    sourceUrl: 'https://unsplash.com/photos/photo-1583121274602-3e2820c69888',
    width: 1200,
    height: 800,
    objectPosition: '50% 50%'
  },
  showroomLamborghini: {
    id: 'showroomLamborghini',
    url: unsplashUrl('photo-1620223741726-7d39ff6e4e6c', 1200),
    alt: 'Lamborghini Sian with stealth paint protection film',
    credit: 'Unsplash Photographer',
    sourceUrl: 'https://unsplash.com/photos/photo-1620223741726-7d39ff6e4e6c',
    width: 1200,
    height: 800,
    objectPosition: '50% 55%'
  },
  showroomPorsche: {
    id: 'showroomPorsche',
    url: unsplashUrl('photo-1597858520171-563a8e8b9925', 1200),
    alt: 'Porsche 911 Carrera after multi-stage correction and ceramic topcoat',
    credit: 'Laurent Perren',
    sourceUrl: 'https://unsplash.com/photos/photo-1597858520171-563a8e8b9925',
    width: 1200,
    height: 800,
    objectPosition: '50% 55%'
  },
  showroomBmwM4: {
    id: 'showroomBmwM4',
    url: unsplashUrl('photo-1617531653332-bd46c24f2068', 1200),
    alt: 'BMW M4 Competition with full front paint protection film',
    credit: 'Unsplash Photographer',
    sourceUrl: 'https://unsplash.com/photos/photo-1617531653332-bd46c24f2068',
    width: 1200,
    height: 800,
    objectPosition: '50% 55%'
  },
  showroomAmgGt: {
    id: 'showroomAmgGt',
    url: unsplashUrl('photo-1627440829335-b42fba2a15dd', 1200),
    alt: 'Mercedes-AMG GT dark metallic finish protected with graphene ceramic',
    credit: 'Unsplash Photographer',
    sourceUrl: 'https://unsplash.com/photos/photo-1627440829335-b42fba2a15dd',
    width: 1200,
    height: 800,
    objectPosition: '50% 55%'
  },
  showroomAudiR8: {
    id: 'showroomAudiR8',
    url: unsplashUrl('photo-1603584173870-7f23fdae1b7a', 1200),
    alt: 'Audi R8 V10 Performance after optical clearcoat polishing',
    credit: 'Unsplash Photographer',
    sourceUrl: 'https://unsplash.com/photos/photo-1603584173870-7f23fdae1b7a',
    width: 1200,
    height: 800,
    objectPosition: '50% 55%'
  },
  showroomMclaren: {
    id: 'showroomMclaren',
    url: unsplashUrl('photo-1532450282623-cad447985374', 1200),
    alt: 'McLaren 720S sculpted bodywork wrapped in self-healing PPF',
    credit: 'Unsplash Photographer',
    sourceUrl: 'https://unsplash.com/photos/photo-1532450282623-cad447985374',
    width: 1200,
    height: 800,
    objectPosition: '50% 55%'
  },
  showroomSls: {
    id: 'showroomSls',
    url: unsplashUrl('photo-1560807319-7c7eff96f601', 1200),
    alt: 'Mercedes SLS AMG gullwing coupe preserved with museum-grade interior and paint care',
    credit: 'Unsplash Photographer',
    sourceUrl: 'https://unsplash.com/photos/photo-1560807319-7c7eff96f601',
    width: 1200,
    height: 800,
    objectPosition: '50% 55%'
  },
  showroomBmwM3: {
    id: 'showroomBmwM3',
    url: unsplashUrl('photo-1622244588672-9290bf3cb1f7', 1200),
    alt: 'BMW M3 Touring styled with dark satin wrap and ceramic wheel coating',
    credit: 'Unsplash Photographer',
    sourceUrl: 'https://unsplash.com/photos/photo-1622244588672-9290bf3cb1f7',
    width: 1200,
    height: 800,
    objectPosition: '50% 55%'
  },
  showroomTaycan: {
    id: 'showroomTaycan',
    url: unsplashUrl('photo-1503376780353-7e6692767b70', 1200),
    alt: 'Porsche Panamera silhouette finished under studio color-matched LEDs',
    credit: 'Olav Tvedt',
    sourceUrl: 'https://unsplash.com/photos/photo-1503376780353-7e6692767b70',
    width: 1200,
    height: 800,
    objectPosition: '50% 55%'
  },
  workDither: {
    id: 'workDither',
    url: unsplashUrl('photo-1704226840161-5718a7894bf0', 1400),
    alt: 'Dark BMW M headlight signature and front fascia inside detailing bay',
    credit: 'Unsplash Photographer',
    sourceUrl: 'https://unsplash.com/photos/photo-1704226840161-5718a7894bf0',
    width: 1400,
    height: 900,
    objectPosition: '50% 50%'
  },
  workWheel: {
    id: 'workWheel',
    url: unsplashUrl('photo-1611157817797-ed7184b2a12d', 1100),
    alt: 'Forged wheel barrel and ceramic brake caliper after high-temp wheel coating',
    credit: 'Unsplash Photographer',
    sourceUrl: 'https://unsplash.com/photos/photo-1611157817797-ed7184b2a12d',
    width: 1100,
    height: 900,
    objectPosition: '50% 50%'
  },
  workInterior: {
    id: 'workInterior',
    url: unsplashUrl('photo-1758795114772-ced07f7e5145', 1100),
    alt: 'Ferrari cockpit hand-stitched leather and carbon trim deep conditioned',
    credit: 'Unsplash Photographer',
    sourceUrl: 'https://unsplash.com/photos/photo-1758795114772-ced07f7e5145',
    width: 1100,
    height: 900,
    objectPosition: '50% 50%'
  },
  workHeadlight: {
    id: 'workHeadlight',
    url: unsplashUrl('photo-1676288176903-a68732722cce', 1100),
    alt: 'Precision sealed headlight lens and front bumper edge wrap',
    credit: 'Unsplash Photographer',
    sourceUrl: 'https://unsplash.com/photos/photo-1676288176903-a68732722cce',
    width: 1100,
    height: 900,
    objectPosition: '50% 50%'
  },
  workForged: {
    id: 'workForged',
    url: unsplashUrl('photo-1777457550589-380ca21207e4', 1100),
    alt: 'Dark alloy wheel spokes sealed against brake dust corrosion',
    credit: 'Unsplash Photographer',
    sourceUrl: 'https://unsplash.com/photos/photo-1777457550589-380ca21207e4',
    width: 1100,
    height: 900,
    objectPosition: '50% 50%'
  },
  workBmwFront: {
    id: 'workBmwFront',
    url: unsplashUrl('photo-1663433340126-1868f62ca7a8', 1100),
    alt: 'Black BMW M front grille and hood reflection after mirror polishing',
    credit: 'Unsplash Photographer',
    sourceUrl: 'https://unsplash.com/photos/photo-1663433340126-1868f62ca7a8',
    width: 1100,
    height: 900,
    objectPosition: '50% 50%'
  },
  workClearcoat: {
    id: 'workClearcoat',
    url: unsplashUrl('photo-1777405843492-70d2f8cb5659', 1100),
    alt: 'Optically clear headlight assembly and polished metallic wing',
    credit: 'Unsplash Photographer',
    sourceUrl: 'https://unsplash.com/photos/photo-1777405843492-70d2f8cb5659',
    width: 1100,
    height: 900,
    objectPosition: '50% 50%'
  },
  workFerrariShield: {
    id: 'workFerrariShield',
    url: unsplashUrl('photo-1764013151490-c8f2c97b15f6', 1100),
    alt: 'Ferrari fender shield emblem framed by seamless paint protection film',
    credit: 'Unsplash Photographer',
    sourceUrl: 'https://unsplash.com/photos/photo-1764013151490-c8f2c97b15f6',
    width: 1100,
    height: 900,
    objectPosition: '50% 50%'
  },
  workWorkshop: {
    id: 'workWorkshop',
    url: unsplashUrl('photo-1601278840447-9af5ac4ed157', 1200),
    alt: 'Black Porsche 911 positioned inside a temperature-controlled studio bay',
    credit: 'Unsplash Photographer',
    sourceUrl: 'https://unsplash.com/photos/photo-1601278840447-9af5ac4ed157',
    width: 1200,
    height: 900,
    objectPosition: '50% 50%'
  }
};

export const ALL_PHOTO_CREDITS = Object.values(STUDIO_IMAGES).filter(
  (img, idx, arr) => arr.findIndex(item => item.sourceUrl === img.sourceUrl) === idx
);
