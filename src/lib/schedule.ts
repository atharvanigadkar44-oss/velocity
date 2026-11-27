export interface StudioScheduleRow {
  day: string;
  date: string;
  isoDate: string;
  bayStatus: 'Available' | '1 bay left' | 'Booked' | 'Closed';
  suggestedService: string;
}

const DAY_FORMATTER = new Intl.DateTimeFormat('en-US', { weekday: 'short' });
const DATE_FORMATTER = new Intl.DateTimeFormat('en-US', { day: '2-digit', month: 'short' });

const BAY_PATTERN: Array<StudioScheduleRow['bayStatus']> = [
  '1 bay left',
  'Available',
  'Booked',
  'Available',
  '1 bay left',
  'Booked',
  'Closed'
];

const SERVICE_SUGGESTIONS: string[] = [
  'Single-stage gloss correction & inspection',
  'Full-body matte or gloss PPF installation',
  'Multi-layer ceramic coating curing window',
  'Color-change vinyl wrap consultation',
  'Interior leather conditioning & Alcantara care',
  'Final handover & curing bay checks',
  'Studio closed (emergency concierge by call)'
];

export function generateWeeklySchedule(startDate: Date = new Date()): StudioScheduleRow[] {
  const rows: StudioScheduleRow[] = [];
  const base = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());

  for (let offset = 0; offset < 7; offset += 1) {
    const current = new Date(base);
    current.setDate(base.getDate() + offset);
    const weekdayIndex = current.getDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
    const mondayIndex = (weekdayIndex + 6) % 7;

    const year = current.getFullYear();
    const month = String(current.getMonth() + 1).padStart(2, '0');
    const dayNum = String(current.getDate()).padStart(2, '0');

    rows.push({
      day: DAY_FORMATTER.format(current),
      date: DATE_FORMATTER.format(current),
      isoDate: `${year}-${month}-${dayNum}`,
      bayStatus: BAY_PATTERN[mondayIndex],
      suggestedService: SERVICE_SUGGESTIONS[mondayIndex]
    });
  }

  return rows;
}
