/**
 * Extra places from GTA6Help's open map data (https://gta6help.com/map/data/).
 * Rows from GTA6Help are CC BY 4.0; rows from GTAVIMap by jeanropke are reused under its terms
 * ("You may reuse the data collected by GTAVIMap, subject to the rights of the game's owners").
 * gtadb rows are left out because the app already loads gtadb.org itself. No screenshots are used.
 */

import type { BlipIconType, LandmarkCategory, RealLandmark } from '../types/map';
import { toMenuSection } from './menuSections';

export interface ExtraPlaceRow {
  id: string;
  n: string;
  c: string;
  x: number;
  y: number;
  a: string;
  d?: string;
  note?: string;
  s: 'gtavimap' | 'gta6help';
}

export interface ExtraPlacesFile {
  meta: { attribution: Record<string, string>; count: number };
  places: ExtraPlaceRow[];
}

type Mapping = [LandmarkCategory, BlipIconType, 1 | 2 | 3];

const COLLECTIBLE: Record<string, BlipIconType> = {
  'ahol-street-art': 'streetart',
  'book-swaps': 'reading',
  'cocaine-flamingos': 'flamingo',
  doubloons: 'doubloon',
  'kenton-treasures': 'treasure',
  'luxury-watches': 'watch',
  meditations: 'meditation',
  meteorites: 'meteorite',
  murals: 'mural',
  playlists: 'playlist',
  reading: 'reading',
  'scoop-containers': 'scoop',
  'style-magazines': 'magazine',
  'tattoo-magazines': 'magazine',
  underwater: 'underwater',
  'waink-scans': 'waink',
};

const STUNTS: Record<string, BlipIconType> = {
  'base-jumps': 'basejump',
  'drone-races': 'drone',
  'knife-flights': 'knifeflight',
  'race-challenges': 'race',
  races: 'race',
  'stunt-jumps': 'stunt',
  'under-the-bridge': 'bridge',
};

const CATEGORY_MAP: Record<string, Mapping> = {
  arcade: ['activities', 'arcade', 3],
  basketball: ['activities', 'sport', 3],
  'easter-eggs': ['landmarks_events', 'mystery', 2],
  fishing: ['activities', 'fishing', 3],
  golf: ['activities', 'golf', 2],
  'mini-golf': ['activities', 'golf', 3],
  gyms: ['activities', 'gym', 2],
  pool: ['activities', 'pool', 3],
  'random-events': ['landmarks_events', 'event', 3],
  'shooting-ranges': ['activities', 'range', 2],
  'car-meets': ['activities', 'carmeet', 2],
  'rare-animals': ['landmarks_events', 'animal', 2],
  'unique-weapons': ['weapons_crime', 'weapon', 2],
  'bus-stops': ['transport', 'busstop', 3],
  'car-washes': ['vehicle_services', 'carwash', 2],
  'contact-cars': ['vehicle_services', 'contactcar', 3],
  'ev-chargers': ['vehicle_services', 'evcharger', 3],
  'ferry-terminals': ['transport', 'transit', 2],
  garages: ['personal', 'garage', 2],
  'gas-stations': ['vehicle_services', 'gas', 2],
  'mod-shops': ['vehicle_services', 'modshop', 1],
  'pay-n-spray': ['vehicle_services', 'spray', 1],
  'standout-vehicles': ['vehicle_services', 'vehicle', 3],
  'train-stations': ['transport', 'transit', 2],
  banks: ['shops_style', 'bank', 2],
  contacts: ['weapons_crime', 'contact', 2],
  'criminal-compounds': ['weapons_crime', 'compound', 2],
  'illegal-operations': ['weapons_crime', 'illegal', 2],
  'jewelry-stores': ['shops_style', 'jewelry', 2],
  'pawn-shops': ['weapons_crime', 'pawn', 2],
  'payday-loans': ['weapons_crime', 'loans', 2],
  safes: ['weapons_crime', 'safe', 3],
  'towable-atms': ['weapons_crime', 'towatm', 3],
  'bars-clubs': ['food_nightlife', 'bar', 2],
  cafes: ['food_nightlife', 'food', 3],
  'fast-food': ['food_nightlife', 'food', 2],
  'street-food': ['food_nightlife', 'food', 3],
  atms: ['shops_style', 'atm', 3],
  barbers: ['shops_style', 'hair', 2],
  'convenience-stores': ['shops_style', 'grocery', 2],
  electronics: ['shops_style', 'electronics', 2],
  'gun-stores': ['weapons_crime', 'gun', 1],
  'liquor-stores': ['shops_style', 'liquor', 2],
  tattoos: ['shops_style', 'tattoo', 2],
  'casual-street': ['shops_style', 'clothes', 2],
  footwear: ['shops_style', 'clothes', 2],
  formal: ['shops_style', 'clothes', 2],
  'souvenir-swimwear': ['shops_style', 'clothes', 2],
  sportswear: ['shops_style', 'clothes', 2],
  thrift: ['shops_style', 'clothes', 2],
};

export function mapExtraCategory(slug: string): Mapping {
  if (CATEGORY_MAP[slug]) return CATEGORY_MAP[slug];
  if (slug.startsWith('cards-')) return ['collectibles', 'card', 3];
  if (COLLECTIBLE[slug]) return ['collectibles', COLLECTIBLE[slug], 3];
  if (STUNTS[slug]) return ['stunts_races', STUNTS[slug], 3];
  return ['landmarks_events', 'event', 3];
}

/** Types that gtadb also maps: these rows are dropped when gtadb already has the place */
const DEDUPE_TYPES: ReadonlySet<BlipIconType> = new Set<BlipIconType>([
  'carwash', 'transit', 'garage', 'gas', 'modshop', 'spray', 'bank', 'bigbank', 'pawn', 'loans', 'jewelry',
  'bar', 'food', 'hair', 'grocery', 'electronics', 'gun', 'liquor', 'tattoo', 'clothes', 'gym', 'sport',
]);

const SAME_TYPE_METERS = 120;
const SAME_NAME_METERS = 300;
const CELL = 300;

export function normalizePlaceName(name: string): string {
  return name.toLowerCase().split(' - ')[0].replace(/[^a-z0-9]/g, '');
}

function namesMatch(a: string, b: string): boolean {
  if (!a || !b) return false;
  if (a === b) return true;
  const [short, long] = a.length <= b.length ? [a, b] : [b, a];
  return short.length >= 5 && long.includes(short);
}

/** Drop-off contacts, listed under Robberies > Drop-offs in the game's map menu */
const DROP_OFFS: Record<string, BlipIconType> = {
  randy: 'drop_randy',
  moses: 'drop_moses',
  tyrone: 'drop_tyrone',
  yasmani: 'drop_yasmani',
  "dunk's trailer": 'drop_dunk',
};

/** Illegal operations by the gang that runs them (the part before the colon in the name) */
const GANG_OPS: Record<string, BlipIconType> = {
  "kolt & associates": 'op_kolt',
  "the guardia brothers": 'op_guardia',
  "san4san": 'op_san4san',
  "ptt youngin$": 'op_ptt',
  "m7": 'op_m7',
  "kingfishers": 'op_kingfishers',
  "la polilla negra": 'op_polilla',
  "final chapter": 'op_finalchapter',
};

/** The game's Big Bank Jobs list. Ocean Beach has a small and a big branch of the same name, so those go by spot */
const BIG_BANK_JOBS: ReadonlySet<string> = new Set(['lombank - downtown', 'fleeca - tequesta', 'fleeca - downtown', 'fleeca - vcia']);
const BIG_BANK_SPOTS: ReadonlyArray<[number, number]> = [
  [1401, 363], // Lombank - Ocean Beach (west)
  [1651, 32], // Lombank - Ocean Beach (south)
  [1777, 1152], // ShoreFront - Ocean Beach (north; the south one is the small job, per Xavier's screenshot)
  [1691, 58], // Fleeca - Ocean Beach (south)
];

function isBigBankJob(row: ExtraPlaceRow): boolean {
  const name = row.n.trim().toLowerCase();
  if (BIG_BANK_JOBS.has(name)) return true;
  return BIG_BANK_SPOTS.some(([x, y]) => Math.abs(row.x - x) < 15 && Math.abs(row.y - y) < 15);
}

export function toExtraLandmark(row: ExtraPlaceRow): RealLandmark {
  const mapped = mapExtraCategory(row.c);
  const drop = row.c === 'contacts' ? DROP_OFFS[row.n.trim().toLowerCase()] : undefined;
  const gang = row.c === 'illegal-operations' ? GANG_OPS[row.n.split(':')[0].trim().toLowerCase()] : undefined;
  // Big Bank Jobs from the game's own list; every other bank is a small Bank Job
  const bigBank = row.c === 'banks' && isBigBankJob(row);
  const [category, blipType, lodPriority]: [LandmarkCategory, BlipIconType, 1 | 2 | 3] = drop
    ? ['weapons_crime', drop, 1]
    : gang
      ? ['weapons_crime', gang, 1]
      : bigBank
        ? ['weapons_crime', 'bigbank', 1]
        : mapped;
  return toMenuSection({
    id: row.id,
    rawTitle: row.n,
    nameEn: row.n,
    nameZh: row.n,
    isNamed: true,
    isEnterable: false,
    isUnconfirmed: false,
    areaEn: row.a,
    areaZh: row.a,
    districtEn: row.d ?? '',
    districtZh: row.d ?? '',
    coords: { gx: row.x, gy: row.y },
    category,
    blipType,
    lodPriority,
    tags: [],
    note: row.note,
    source: row.s,
  });
}

/** Convert extra rows and drop the ones gtadb already has (same icon nearby, or same name close by) */
export function mergeExtraPlaces(core: readonly RealLandmark[], rows: readonly ExtraPlaceRow[]): RealLandmark[] {
  const grid = new Map<string, RealLandmark[]>();
  const names = new Map<string, string>();
  for (const lm of core) {
    const key = `${Math.floor(lm.coords.gx / CELL)}:${Math.floor(lm.coords.gy / CELL)}`;
    const bucket = grid.get(key);
    if (bucket) bucket.push(lm);
    else grid.set(key, [lm]);
    names.set(lm.id, normalizePlaceName(lm.nameEn));
  }

  const kept: RealLandmark[] = [];
  const seen = new Set<string>();
  for (const row of rows) {
    if (!Number.isFinite(row.x) || !Number.isFinite(row.y) || seen.has(row.id)) continue;
    seen.add(row.id);
    const extra = toExtraLandmark(row);
    if (DEDUPE_TYPES.has(extra.blipType) && hasCoreTwin(extra, grid, names)) continue;
    kept.push(extra);
  }
  return kept;
}

function hasCoreTwin(
  extra: RealLandmark,
  grid: Map<string, RealLandmark[]>,
  names: Map<string, string>,
): boolean {
  const cx = Math.floor(extra.coords.gx / CELL);
  const cy = Math.floor(extra.coords.gy / CELL);
  const name = normalizePlaceName(extra.nameEn);
  for (let dx = -1; dx <= 1; dx += 1) {
    for (let dy = -1; dy <= 1; dy += 1) {
      const bucket = grid.get(`${cx + dx}:${cy + dy}`);
      if (!bucket) continue;
      for (const lm of bucket) {
        const d = Math.hypot(lm.coords.gx - extra.coords.gx, lm.coords.gy - extra.coords.gy);
        if (d <= SAME_TYPE_METERS && lm.blipType === extra.blipType) return true;
        if (d <= SAME_NAME_METERS && namesMatch(names.get(lm.id) ?? '', name)) return true;
      }
    }
  }
  return false;
}
