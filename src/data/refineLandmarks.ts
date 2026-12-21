/**
 * Fixes icons for places that gtadb.org only tags as generic ("retail", "enterable").
 * Uses each place's own tags and name, so a pawn shop gets the pawn icon instead of a
 * store basket or a door. Runs once when the dataset loads; nothing is invented.
 */

import type { BlipIconType, LandmarkCategory, LandmarksDataset, RealLandmark } from '../types/map';

interface Refinement {
  blipType: BlipIconType;
  category: LandmarkCategory;
  lodPriority: 1 | 2 | 3;
}

/** Only places with one of these generic icons are refined; specific icons are kept */
const GENERIC_TYPES: ReadonlySet<BlipIconType> = new Set<BlipIconType>([
  'shop',
  'enterable',
  'landmark',
  'building',
]);

interface Rule {
  test: (name: string, tags: ReadonlySet<string>) => boolean;
  result: Refinement;
}

const RULES: Rule[] = [
  {
    test: (n, t) => t.has('#guns') || /\bguns?\b|firearm|ammu|\bammo\b|gunsmith|\barms\b/i.test(n),
    result: { blipType: 'gun', category: 'weapons_crime', lodPriority: 1 },
  },
  {
    test: (n, t) => t.has('#pawn') || /\bpawn/i.test(n),
    result: { blipType: 'pawn', category: 'weapons_crime', lodPriority: 1 },
  },
  {
    test: (_n, t) => t.has('#fence') || t.has('fence'),
    result: { blipType: 'fence', category: 'weapons_crime', lodPriority: 1 },
  },
  {
    test: (n, t) => t.has('#loans') || /payday|\bloans?\b|cash advance/i.test(n),
    result: { blipType: 'loans', category: 'weapons_crime', lodPriority: 1 },
  },
  {
    test: (n, t) => t.has('#jewels') || /jewel/i.test(n),
    result: { blipType: 'jewelry', category: 'shops_style', lodPriority: 2 },
  },
  {
    test: (n, t) =>
      !t.has('#liquor') &&
      (t.has('#bank') || t.has('bank') || /\bbank\b|lombank|\bfleeca\b(?!\s+field)|credit union/i.test(n)),
    result: { blipType: 'bank', category: 'shops_style', lodPriority: 2 },
  },
  {
    test: (n, t) => t.has('#gas') || /gas station|gas stop|\bgas mart\b/i.test(n),
    result: { blipType: 'gas', category: 'vehicle_services', lodPriority: 1 },
  },
  {
    test: (_n, t) => t.has('#garage'),
    result: { blipType: 'garage', category: 'personal', lodPriority: 2 },
  },
  {
    test: (n, t) => t.has('#carwash') || /car ?wash/i.test(n),
    result: { blipType: 'carwash', category: 'vehicle_services', lodPriority: 2 },
  },
  {
    test: (n, t) => t.has('#liquor') || t.has('#beer') || /liquor/i.test(n),
    result: { blipType: 'liquor', category: 'shops_style', lodPriority: 2 },
  },
  {
    test: (n, t) => t.has('#pharmacy') || /pharm|drug ?store/i.test(n),
    result: { blipType: 'pharmacy', category: 'shops_style', lodPriority: 2 },
  },
  {
    test: (n, t) =>
      t.has('#supermarket') ||
      t.has('supermarket') ||
      t.has('#convenience') ||
      t.has('#bargain') ||
      /market|grocer|\bmart\b|food depot/i.test(n),
    result: { blipType: 'grocery', category: 'shops_style', lodPriority: 2 },
  },
  {
    test: (n) => /salon|barber/i.test(n),
    result: { blipType: 'hair', category: 'shops_style', lodPriority: 2 },
  },
  {
    test: (n, t) =>
      ['#casual', '#formal', '#souvenirs', '#thrift', '#sportswear', '#clothing', '#streetwear'].some((tag) =>
        t.has(tag),
      ) || /boutique|cloth|apparel/i.test(n),
    result: { blipType: 'clothes', category: 'shops_style', lodPriority: 2 },
  },
  {
    test: (_n, t) => t.has('#streetfood') || t.has('#deli') || t.has('#delit') || t.has('#ice'),
    result: { blipType: 'food', category: 'food_nightlife', lodPriority: 2 },
  },
  {
    test: (n) => /\bhotel\b|\bmotel\b|\binn\b/i.test(n),
    result: { blipType: 'hotel', category: 'personal', lodPriority: 2 },
  },
];

const SPRAY_RE = /pay\s*'?\s*n\s*'?\s*spray/i;

export function refineLandmark(item: RealLandmark): RealLandmark {
  // Pay 'n' Spray shares the mod shop icon in the source data; give it its own
  if (
    item.tags.some((tag) => ["#pay'n'spray", '#paynspray'].includes(tag.toLowerCase())) ||
    SPRAY_RE.test(item.nameEn)
  ) {
    return { ...item, blipType: 'spray', category: 'vehicle_services', lodPriority: 1 };
  }
  if (!GENERIC_TYPES.has(item.blipType)) return item;
  // Unnamed places keep their icon: only the name or a specific tag can say what a place is
  const tags = new Set(item.tags.map((tag) => tag.trim().toLowerCase()));
  const name = item.isNamed ? `${item.nameEn} ${item.rawTitle}` : '';
  for (const rule of RULES) {
    if (rule.test(name, tags)) {
      if (rule.result.blipType === item.blipType) return item;
      return { ...item, ...rule.result };
    }
  }
  return item;
}

/** Parking lots and garages are left off the map (Xavier doesn't use them) */
const PARKING_RE = /\bparking\b|\bcar ?park\b/i;

export function isParking(item: RealLandmark): boolean {
  return PARKING_RE.test(`${item.nameEn} ${item.rawTitle}`);
}

export function refineDataset(data: LandmarksDataset): LandmarksDataset {
  return {
    ...data,
    landmarks: data.landmarks.filter((item) => !isParking(item)).map(refineLandmark),
  };
}
