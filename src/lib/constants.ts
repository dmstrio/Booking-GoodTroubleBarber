export interface MainService {
  id: string;
  name: string;
  price: number;
  priceLabel: string;
  duration: string;
  badge?: string;
  description: string;
}

export interface AddonService {
  id: string;
  name: string;
  price: number;
  priceLabel: string;
  duration: string;
  description: string;
}

export interface NightSession {
  time: '19:00' | '20:00' | '21:00' | '22:00';
  label: string;
  sessionNumber: string;
}

export const MAIN_SERVICES: MainService[] = [
  {
    id: 'skin-fade',
    name: 'Skin Fade',
    price: 50000,
    priceLabel: 'IDR 50K',
    duration: '45 min',
    badge: 'MOST BOOKED',
    description: 'Smooth and precise burst & taper fade.',
  },
  {
    id: 'scissor-cut',
    name: 'Scissor Cut',
    price: 50000,
    priceLabel: 'IDR 50K',
    duration: '45 min',
    description: 'Full scissor cut, textured & natural finish.',
  },
  {
    id: 'classic-cut',
    name: 'Classic Cut',
    price: 45000,
    priceLabel: 'IDR 45K',
    duration: '45 min',
    description: 'Timeless style, clipper & scissor combo.',
  },
  {
    id: 'clipper-cut',
    name: 'Clipper Cut',
    price: 45000,
    priceLabel: 'IDR 45K',
    duration: '35 min',
    description: 'Buzz cut or practical clipper grading.',
  },
  {
    id: 'student-haircut',
    name: 'Student Haircut',
    price: 40000,
    priceLabel: 'IDR 40K',
    duration: '40 min',
    badge: 'STUDENT SPECIAL',
    description: 'Show valid student ID / KTM.',
  },
];

export const ADDON_SERVICES: AddonService[] = [
  {
    id: 'beard-trim',
    name: 'Beard Trim',
    price: 35000,
    priceLabel: '+IDR 35K',
    duration: '30 min',
    description: 'Shape & groom',
  },
  {
    id: 'head-shave',
    name: 'Head Shave',
    price: 35000,
    priceLabel: '+IDR 35K',
    duration: '30 min',
    description: 'Clean razor finish',
  },
  {
    id: 'line-up',
    name: 'Line Up',
    price: 30000,
    priceLabel: '+IDR 30K',
    duration: '15 min',
    description: 'Edge & hairline cleanup',
  },
];

export const NIGHT_SESSIONS: NightSession[] = [
  { time: '19:00', label: '19:00 WIB', sessionNumber: 'Session 01' },
  { time: '20:00', label: '20:00 WIB', sessionNumber: 'Session 02' },
  { time: '21:00', label: '21:00 WIB', sessionNumber: 'Session 03' },
  { time: '22:00', label: '22:00 WIB', sessionNumber: 'Session 04' },
];

export const JAKARTA_TZ = 'Asia/Jakarta';

export function getJakartaDates(days = 7) {
  const now = new Date();
  const jakartaNowStr = now.toLocaleDateString('en-CA', { timeZone: JAKARTA_TZ });
  const [year, month, day] = jakartaNowStr.split('-').map(Number);

  const dates: Array<{
    dateStr: string;
    dayLabel: string;
    shortDate: string;
    fullLabel: string;
    isToday: boolean;
  }> = [];

  for (let i = 0; i < days; i++) {
    const d = new Date(Date.UTC(year, month - 1, day + i));
    const dateStr = d.toISOString().slice(0, 10);

    const dayLabel =
      i === 0
        ? 'Hari Ini'
        : i === 1
          ? 'Besok'
          : new Intl.DateTimeFormat('id-ID', {
              weekday: 'short',
              timeZone: 'UTC',
            }).format(d);

    const shortDate = new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      timeZone: 'UTC',
    }).format(d);

    const fullLabel = new Intl.DateTimeFormat('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(d);

    dates.push({
      dateStr,
      dayLabel,
      shortDate,
      fullLabel,
      isToday: i === 0,
    });
  }

  return dates;
}

export function formatIDR(amount: number): string {
  return `IDR ${amount.toLocaleString('id-ID')}`;
}
