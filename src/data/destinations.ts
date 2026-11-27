import { attachPhotos } from '../lib/photos';
import type { Kind, Region } from './types';
export interface Destination {
  slug: string; name: string; country: string; region: Region; kind: Kind; seed: number;
  featured?: boolean; tagline: string; intro: string; bestTime: string; highlights: string[];
  /** Optional real photo path, e.g. '/images/amalfi.jpg' (file in /public/images). */
  photo?: string; gallery?: (string | undefined)[];
}
export const destinations: Destination[] = [
  { slug: 'amalfi-coast', name: 'Amalfi Coast', country: 'Italy', region: 'Europe', kind: 'coast', seed: 4, featured: true,
    tagline: 'Lemon terraces above a luminous sea.',
    intro: 'Cliffside villages stack themselves above the Tyrrhenian in shades of apricot and cream. Come for slow lunches, private boats and paths that still belong to the locals.',
    bestTime: 'May–June, September', highlights: ['Private boat day to hidden coves', 'Cooking class in a lemon grove', 'Path of the Gods at first light', 'Evening aperitivo in Ravello'] },
  { slug: 'provence', name: 'Provence', country: 'France', region: 'Europe', kind: 'mountains', seed: 9,
    tagline: 'Lavender, limestone and long golden light.',
    intro: 'A landscape painted in ochre and olive, where village markets set the rhythm of the day and every table is worth the detour.',
    bestTime: 'June–July, late September', highlights: ['Lavender fields at sunrise', 'Truffle and wine tasting in the Luberon', 'Hilltop villages by bicycle', 'Market morning in Aix'] },
  { slug: 'kyoto', name: 'Kyoto', country: 'Japan', region: 'Asia', kind: 'mountains', seed: 14, featured: true,
    tagline: 'Temples, tea and the art of stillness.',
    intro: 'Japan’s former capital rewards the unhurried traveller: moss gardens at opening time, tea ceremonies with a master, and ryokan evenings measured in courses.',
    bestTime: 'March–April, November', highlights: ['Private tea ceremony in a machiya', 'Dawn walk through Fushimi Inari', 'Kaiseki dinner in Gion', 'Artisan studio visits in Nishijin'] },
  { slug: 'bali', name: 'Ubud & Bali', country: 'Indonesia', region: 'Asia', kind: 'jungle', seed: 21, featured: true,
    tagline: 'Rice terraces, ritual and restoration.',
    intro: 'Bali’s highlands pair lush jungle with a living craft culture. Stay in a sanctuary above the river valley and let the days soften.',
    bestTime: 'April–October', highlights: ['Sunrise yoga above the rice terraces', 'Temple ceremony with a local guide', 'Balinese cooking at a family compound', 'Herbal spa ritual'] },
  { slug: 'wadi-rum', name: 'Wadi Rum', country: 'Jordan', region: 'Middle East', kind: 'dunes', seed: 6, featured: true,
    tagline: 'Rose-red desert under a million stars.',
    intro: 'Vast sandstone corridors and silent dunes, crossed with Bedouin guides who know every shadow. Sleep under glass and wake to a copper sunrise.',
    bestTime: 'March–May, October–November', highlights: ['Jeep and camel crossing at golden hour', 'Stargazing from a bubble suite', 'Bedouin zarb dinner in the sand', 'Petra by candlelight'] },
  { slug: 'muscat', name: 'Muscat & the Coast', country: 'Oman', region: 'Middle East', kind: 'coast', seed: 17,
    tagline: 'Whitewashed calm between mountains and sea.',
    intro: 'Oman offers quiet confidence: frankincense souks, turquoise wadis and a coast where dhows still sail at dusk.',
    bestTime: 'October–April', highlights: ['Dhow cruise along the fjords', 'Swim in a hidden wadi', 'Frankincense and spice souk walk', 'Concert evening at the Royal Opera House'] },
  { slug: 'marrakech', name: 'Marrakech & the Atlas', country: 'Morocco', region: 'Africa', kind: 'city', seed: 3, featured: true,
    tagline: 'Rose-pink walls, riads and mountain air.',
    intro: 'Lose yourself in the medina, then retreat to a courtyard riad where mint tea is always waiting. The Atlas foothills are an hour away.',
    bestTime: 'March–May, October–November', highlights: ['Private medina craft tour', 'Hot-air balloon over the Palmeraie', 'Berber lunch in the Atlas', 'Hammam ritual and rooftop dinner'] },
  { slug: 'serengeti', name: 'Serengeti', country: 'Tanzania', region: 'Africa', kind: 'dunes', seed: 11,
    tagline: 'The great migration on an endless plain.',
    intro: 'Follow the herds with expert guides from a camp that treads lightly. Evenings are lantern-lit, mornings begin with lions.',
    bestTime: 'June–October', highlights: ['Migration river crossings', 'Sunrise balloon safari', 'Walking safari with a Maasai guide', 'Sundowners on a kopje'] },
  { slug: 'cape-winelands', name: 'Cape Winelands', country: 'South Africa', region: 'Africa', kind: 'mountains', seed: 7,
    tagline: 'Mountains, vineyards and Cape Dutch grace.',
    intro: 'Franschhoek and Stellenbosch combine world-class wine with whitewashed gables and ocean air only a short drive away.',
    bestTime: 'November–March', highlights: ['Private cellar tastings', 'Chef’s table with vineyard pairing', 'Cable car up Table Mountain', 'Cape Peninsula coastal drive'] },
  { slug: 'patagonia', name: 'Patagonia', country: 'Chile', region: 'Americas', kind: 'mountains', seed: 30, featured: true,
    tagline: 'Granite towers at the edge of the map.',
    intro: 'Torres del Paine rises from turquoise lakes and windswept steppe. Hike by day, then return to an estancia with a fire and a Malbec.',
    bestTime: 'November–March', highlights: ['Guided day hikes to the Towers', 'Horse ride with gauchos', 'Glacier lake boat trip', 'Asado under the southern sky'] },
  { slug: 'oaxaca', name: 'Oaxaca', country: 'Mexico', region: 'Americas', kind: 'city', seed: 19,
    tagline: 'Colour, craft and the finest mole.',
    intro: 'A city of ochre walls, mezcal houses and market kitchens, with artisan villages and ancient Zapotec ruins within easy reach.',
    bestTime: 'October–April', highlights: ['Mezcal tasting at a family palenque', 'Weaving village with a master artisan', 'Market breakfast with a chef', 'Monte Albán at dawn'] },
];
attachPhotos(destinations, 'destinations', true);
