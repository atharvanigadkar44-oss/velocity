export interface StudioStat {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

// Sample figures: replace with verified studio telemetry before launch
export const STUDIO_STATS: StudioStat[] = [
  { id: 'vehicles', value: 1200, suffix: '+', label: 'Vehicles Detailed' },
  { id: 'protection', value: 98, suffix: '%', label: 'Protection Satisfaction' },
  { id: 'experience', value: 10, suffix: '+ Years', label: 'Master Experience' },
  { id: 'bays', value: 4, suffix: ' Bays', label: 'Dedicated Studio Bays' }
];
