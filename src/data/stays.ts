import { attachPhotos } from '../lib/photos';
import type { Kind } from './types';
export type StayType = 'Boutique Hotel' | 'Luxury Resort' | 'Private Villa' | 'Unique Stay';
export const stayTypes: StayType[] = ['Boutique Hotel', 'Luxury Resort', 'Private Villa', 'Unique Stay'];
export type Band = '$$$' | '$$$$' | '$$$$$';
export interface Stay {
  slug: string; name: string; type: StayType; destination: string; location: string; band: Band;
  /** SAMPLE nightly rate in USD. Demonstration data only. */
  from: number; amenities: string[]; description: string; kind: Kind; seed: number; photo?: string; featured?: boolean;
}
export const stays: Stay[] = [
  { slug: 'villa-fiore', name: 'Villa Fiore', type: 'Private Villa', destination: 'amalfi-coast', location: 'Positano, Italy', band: '$$$$$', from: 1850, kind: 'coast', seed: 41, featured: true,
    amenities: ['Private pool', 'Chef and butler', 'Sea-view terraces', 'Boat transfers'],
    description: 'A six-bedroom clifftop villa wrapped in bougainvillea, with a private chef and a terrace that drops straight to the sea.' },
  { slug: 'maison-lavande', name: 'Maison Lavande', type: 'Boutique Hotel', destination: 'provence', location: 'Gordes, France', band: '$$$', from: 420, kind: 'mountains', seed: 42,
    amenities: ['Spa', 'Restaurant', 'Pool', 'Bicycles'],
    description: 'Twelve rooms in a restored stone farmhouse among lavender fields, with a candlelit restaurant using only produce from the valley.' },
  { slug: 'ryokan-tsukikage', name: 'Ryokan Tsukikage', type: 'Boutique Hotel', destination: 'kyoto', location: 'Higashiyama, Kyoto', band: '$$$$', from: 760, kind: 'mountains', seed: 43, featured: true,
    amenities: ['Private onsen', 'Kaiseki dining', 'Tea room', 'Garden views'],
    description: 'Nine tatami suites around a moss garden. Dinner is kaiseki, bedding is laid out for you, and mornings begin with matcha.' },
  { slug: 'alaya-sanctuary', name: 'Alaya Ubud Sanctuary', type: 'Luxury Resort', destination: 'bali', location: 'Ubud, Bali', band: '$$$$', from: 640, kind: 'jungle', seed: 44, featured: true,
    amenities: ['Infinity pool', 'Wellness spa', 'Yoga pavilion', 'Cooking school'],
    description: 'Thirty jungle villas above the Ayung River, with a spa built around Balinese healing traditions and sunrise yoga each morning.' },
  { slug: 'villa-tirta', name: 'Villa Tirta', type: 'Private Villa', destination: 'bali', location: 'Uluwatu, Bali', band: '$$$$', from: 980, kind: 'islands', seed: 45,
    amenities: ['Private pool', 'Cliff access', 'Daily breakfast chef', 'Driver'],
    description: 'A four-bedroom villa in carved limestone and teak, perched above the Indian Ocean with its own staircase to a quiet cove.' },
  { slug: 'wadi-sands-camp', name: 'Wadi Sands Camp', type: 'Unique Stay', destination: 'wadi-rum', location: 'Wadi Rum, Jordan', band: '$$$', from: 380, kind: 'dunes', seed: 46, featured: true,
    amenities: ['Bubble suites', 'Stargazing guide', 'Bedouin dinners', 'Desert excursions'],
    description: 'Transparent suites facing the desert sky, a communal fire pit and Bedouin hosts who guide you across the sand by day.' },
  { slug: 'al-bahr-residence', name: 'Al Bahr Residence', type: 'Boutique Hotel', destination: 'muscat', location: 'Muscat, Oman', band: '$$$', from: 450, kind: 'coast', seed: 47,
    amenities: ['Private beach', 'Spa', 'Rooftop dining', 'Airport transfers'],
    description: 'A white-domed retreat on the Gulf of Oman with a quiet beach, hammam spa and a rooftop for sunset coffee.' },
  { slug: 'riad-noor', name: 'Riad Noor', type: 'Boutique Hotel', destination: 'marrakech', location: 'Medina, Marrakech', band: '$$$', from: 340, kind: 'city', seed: 48,
    amenities: ['Courtyard pool', 'Hammam', 'Rooftop terrace', 'Cooking classes'],
    description: 'Eight suites around a tiled courtyard with a lemon tree, a rooftop with Atlas views and breakfast served wherever you like.' },
  { slug: 'kopje-camp', name: 'Kopje Tented Camp', type: 'Unique Stay', destination: 'serengeti', location: 'Central Serengeti, Tanzania', band: '$$$$$', from: 1650, kind: 'dunes', seed: 49,
    amenities: ['Private guide', 'Game drives', 'Lantern dining', 'Solar-powered'],
    description: 'Ten canvas suites with copper tubs, set among granite kopjes. Your guide and vehicle stay with you for the entire visit.' },
  { slug: 'domaine-lumiere', name: 'Domaine Lumière', type: 'Private Villa', destination: 'cape-winelands', location: 'Franschhoek, South Africa', band: '$$$$', from: 890, kind: 'mountains', seed: 50,
    amenities: ['Vineyard views', 'Private chef', 'Pool', 'Wine cellar'],
    description: 'A Cape Dutch estate with its own vines, a cellar for private tastings and a long table under oak trees.' },
  { slug: 'estancia-cielo-azul', name: 'Estancia Cielo Azul', type: 'Luxury Resort', destination: 'patagonia', location: 'Torres del Paine, Chile', band: '$$$$$', from: 1200, kind: 'mountains', seed: 51, featured: true,
    amenities: ['Guided hikes', 'Horse riding', 'Spa and hot tubs', 'All-inclusive dining'],
    description: 'A working estancia reimagined as a lodge: wool-lined suites, panoramic lounges and daily excursions with expert guides.' },
  { slug: 'casa-marigold', name: 'Casa Marigold', type: 'Boutique Hotel', destination: 'oaxaca', location: 'Centro Histórico, Oaxaca', band: '$$$', from: 310, kind: 'city', seed: 52,
    amenities: ['Courtyard garden', 'Mezcal bar', 'Rooftop', 'Artisan workshops'],
    description: 'A seventeenth-century townhouse with ten rooms around a bougainvillea courtyard and a mezcal cellar below.' },
];
attachPhotos(stays, 'stays', true);
