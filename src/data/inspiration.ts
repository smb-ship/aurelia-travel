import type { Kind } from './types';
export const inspiration: { title: string; kicker: string; text: string; href: string; kind: Kind; seed: number }[] = [
  { title: 'The case for one great hotel', kicker: 'Stays', text: 'Why a single, beautifully chosen base often beats a week of moving on.', href: '/stays', kind: 'city', seed: 91 },
  { title: 'Shoulder season, perfected', kicker: 'Planning', text: 'The weeks just before and after peak: softer light, quieter places, better service.', href: '/destinations', kind: 'coast', seed: 92 },
  { title: 'Travel that tastes of somewhere', kicker: 'Experiences', text: 'Markets, kitchens and cellars: the quickest route into a place is through its table.', href: '/experiences', kind: 'dunes', seed: 93 },
];
