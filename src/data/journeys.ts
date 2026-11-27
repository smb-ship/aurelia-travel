import { attachPhotos } from '../lib/photos';
import type { Kind } from './types';
export interface Journey {
  slug: string; title: string; destination: string; days: number; kind: Kind; seed: number; summary: string; photo?: string;
  highlights: string[]; itinerary: { when: string; title: string; text: string }[];
}
export const journeys: Journey[] = [
  { slug: 'amalfi-slow-season', title: 'The Amalfi Slow Season', destination: 'amalfi-coast', days: 7, kind: 'coast', seed: 81,
    summary: 'A week of villa living, boat days and long lunches, timed for the quiet shoulder season.',
    highlights: ['Private villa with chef', 'Boat day to Capri', 'Lemon-grove cooking lunch', 'Path of the Gods hike'],
    itinerary: [
      { when: 'Day 1–2', title: 'Arrive and settle', text: 'Private transfer to Positano, welcome dinner on the terrace and a slow first morning.' },
      { when: 'Day 3', title: 'Sea day', text: 'Private boat to hidden coves and Capri, with lunch aboard.' },
      { when: 'Day 4–5', title: 'Ravello and the paths', text: 'Guided Path of the Gods hike, then a concert in the gardens of Villa Rufolo.' },
      { when: 'Day 6', title: 'Lemon-grove lunch', text: 'Cooking class with a local family, followed by an unhurried afternoon.' },
      { when: 'Day 7', title: 'Farewell', text: 'Breakfast on the terrace and private transfer to Naples.' } ] },
  { slug: 'kyoto-quiet-provinces', title: 'Kyoto and the Quiet Provinces', destination: 'kyoto', days: 9, kind: 'mountains', seed: 82,
    summary: 'Temples before the crowds, a ryokan retreat and the countryside few visitors see.',
    highlights: ['Ryokan with private onsen', 'Private tea ceremony', 'Kaiseki in Gion', 'Rural craft villages'],
    itinerary: [
      { when: 'Day 1–2', title: 'Arrive in Kyoto', text: 'Check in to your ryokan, followed by a private evening walk through Gion.' },
      { when: 'Day 3–4', title: 'Temples at dawn', text: 'Early entry to Fushimi Inari and Kinkaku-ji, then a tea ceremony with a master.' },
      { when: 'Day 5–6', title: 'The provinces', text: 'Travel by train to a mountain village for pottery, paper-making and a farmhouse dinner.' },
      { when: 'Day 7–8', title: 'Back in the city', text: 'Artisan studios in Nishijin and a private kaiseki dinner.' },
      { when: 'Day 9', title: 'Departure', text: 'Transfer to Kansai Airport.' } ] },
  { slug: 'atlas-to-sahara', title: 'Atlas to Sahara', destination: 'marrakech', days: 8, kind: 'dunes', seed: 83,
    summary: 'From a riad courtyard to a desert camp, crossing mountain passes and kasbah valleys.',
    highlights: ['Riad in the medina', 'Berber lunch in the Atlas', 'Kasbah of Aït Benhaddou', 'Night in a desert camp'],
    itinerary: [
      { when: 'Day 1–2', title: 'Marrakech', text: 'Medina craft tour with a private guide and a rooftop dinner.' },
      { when: 'Day 3', title: 'Over the High Atlas', text: 'Drive the Tizi n’Tichka pass with a Berber lunch in a mountain home.' },
      { when: 'Day 4–5', title: 'Kasbahs and valleys', text: 'Aït Benhaddou, the Dadès Valley and the palm groves of Skoura.' },
      { when: 'Day 6–7', title: 'The Sahara', text: 'Camel ride at sunset, a night in a luxury desert camp and a dawn over the dunes.' },
      { when: 'Day 8', title: 'Return', text: 'Scenic drive or short flight back to Marrakech.' } ] },
  { slug: 'migration-safari', title: 'The Great Migration', destination: 'serengeti', days: 8, kind: 'dunes', seed: 84,
    summary: 'A private-guide safari timed to the river crossings, with camp nights beneath the stars.',
    highlights: ['Private guide and vehicle', 'River crossings', 'Sunrise balloon', 'Walking safari'],
    itinerary: [
      { when: 'Day 1', title: 'Arusha', text: 'Arrive and transfer to a boutique lodge to meet your guide.' },
      { when: 'Day 2–3', title: 'Tarangire', text: 'Baobabs, elephant herds and a first night under canvas.' },
      { when: 'Day 4–7', title: 'Central Serengeti', text: 'Game drives, a balloon at dawn and a walking safari with a Maasai guide.' },
      { when: 'Day 8', title: 'Fly out', text: 'Final sunrise drive and charter flight to Arusha.' } ] },
  { slug: 'end-of-the-world', title: 'End of the World, Gently', destination: 'patagonia', days: 10, kind: 'mountains', seed: 85,
    summary: 'Ten days between granite towers, glacier lakes and the warm fire of an estancia.',
    highlights: ['Estancia lodge base', 'Guided Towers hike', 'Glacier boat trip', 'Gaucho horse ride'],
    itinerary: [
      { when: 'Day 1–2', title: 'Santiago and Punta Arenas', text: 'City dinner, then a flight south and the drive into the park.' },
      { when: 'Day 3–5', title: 'Torres del Paine', text: 'Guided hikes tailored to your pace, ending each day in the spa.' },
      { when: 'Day 6–7', title: 'Lakes and glaciers', text: 'Boat trip to a glacier face and a horse ride with gauchos.' },
      { when: 'Day 8–9', title: 'Rest days', text: 'Optional kayaking, fishing or a day at the lodge by the fire.' },
      { when: 'Day 10', title: 'Return', text: 'Flight north with a final stop for a farewell dinner.' } ] },
];
attachPhotos(journeys, 'journeys');
