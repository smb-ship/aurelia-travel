import { attachPhotos } from '../lib/photos';
import type { Kind } from './types';
export type Category = 'Cultural' | 'Nature' | 'Culinary' | 'Wellness' | 'Adventure';
export const categories: Category[] = ['Cultural', 'Nature', 'Culinary', 'Wellness', 'Adventure'];
export interface Experience { slug: string; title: string; category: Category; destination: string; duration: string; summary: string; kind: Kind; seed: number; featured?: boolean; photo?: string; }
export const experiences: Experience[] = [
  { slug: 'tea-ceremony', title: 'A Private Tea Ceremony with a Master', category: 'Cultural', destination: 'kyoto', duration: '2 hours', kind: 'mountains', seed: 61, featured: true, summary: 'Learn the quiet choreography of chado in a historic machiya, guided by a practising tea master.' },
  { slug: 'medina-craft', title: 'Medina Artisans, Behind the Doors', category: 'Cultural', destination: 'marrakech', duration: 'Half day', kind: 'city', seed: 62, summary: 'Visit weavers, zellige cutters and leather workers whose studios are closed to the public.' },
  { slug: 'weaving-village', title: 'Weaving with a Zapotec Master', category: 'Cultural', destination: 'oaxaca', duration: 'Full day', kind: 'city', seed: 63, summary: 'Spend a day in Teotitlán, dyeing wool with cochineal and indigo before a family lunch.' },
  { slug: 'migration-balloon', title: 'Sunrise Balloon over the Migration', category: 'Nature', destination: 'serengeti', duration: '3 hours', kind: 'dunes', seed: 64, featured: true, summary: 'Float above the plains at dawn, then toast with a bush breakfast where you land.' },
  { slug: 'wadi-stars', title: 'Stargazing in the Red Desert', category: 'Nature', destination: 'wadi-rum', duration: 'Evening', kind: 'dunes', seed: 65, summary: 'An astronomer-guide maps the southern sky from a dune ridge, with Bedouin tea by the fire.' },
  { slug: 'lemon-grove', title: 'Lunch in a Lemon Grove', category: 'Culinary', destination: 'amalfi-coast', duration: '4 hours', kind: 'coast', seed: 66, featured: true, summary: 'Cook handmade pasta with a nonna, then eat long tables under the citrus trees.' },
  { slug: 'mezcal-trail', title: 'The Mezcal Trail', category: 'Culinary', destination: 'oaxaca', duration: 'Full day', kind: 'city', seed: 67, summary: 'Visit family palenques, taste rare agave varieties and learn the craft from the maestros.' },
  { slug: 'cellar-pairing', title: 'Chef’s Table in the Cellar', category: 'Culinary', destination: 'cape-winelands', duration: '3 hours', kind: 'mountains', seed: 68, summary: 'A seven-course menu paired to single-vineyard wines, served among the barrels.' },
  { slug: 'sunrise-yoga', title: 'Sunrise Yoga above the Terraces', category: 'Wellness', destination: 'bali', duration: '90 minutes', kind: 'jungle', seed: 69, featured: true, summary: 'Breathwork and gentle flow on a bamboo pavilion, ending with a herbal tonic and fruit.' },
  { slug: 'hammam-ritual', title: 'Hammam and Argan Ritual', category: 'Wellness', destination: 'marrakech', duration: '2 hours', kind: 'city', seed: 70, summary: 'A traditional scrub, rhassoul wrap and argan massage in a candlelit marble hammam.' },
  { slug: 'torres-hike', title: 'Guided Hike to the Towers', category: 'Adventure', destination: 'patagonia', duration: 'Full day', kind: 'mountains', seed: 71, summary: 'The iconic trail with an expert guide, a packed gourmet lunch and a sunset pisco on return.' },
  { slug: 'dhow-fjords', title: 'Dhow Cruise along the Fjords', category: 'Adventure', destination: 'muscat', duration: 'Full day', kind: 'coast', seed: 72, summary: 'Sail the Musandam-style coast by dhow, swimming and snorkelling in glassy coves.' },
];
attachPhotos(experiences, 'experiences');
