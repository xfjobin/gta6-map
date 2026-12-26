/**
 * Quick filter presets: one tap shows only the places that matter for a job.
 * Built from gtadb.org tags, icon types and names; nothing is added by hand.
 */

import type { BlipIconType, RealLandmark } from '../types/map';

export type QuickPreset = 'robbery' | 'hidden';

export const QUICK_PRESETS: readonly QuickPreset[] = ['hidden', 'robbery'];

/** After a robbery: lose the heat, swap or respray the car, change clothes, sell the loot, plus robbery targets */
const ROBBERY_TYPES: ReadonlySet<BlipIconType> = new Set<BlipIconType>([
  'modshop', // Pay 'n' Spray and mod shops share this icon
  'gas',
  'safehouse',
  'clothes',
  'fence',
  'pawn',
  'bank',
  'jewelry',
  'spray',
  'loans',
  'safe',
  'towatm',
]);

const FENCE_RE = /\bpawn\b/i;
const TARGET_RE = /\bbank\b|jewel/i;

export function matchesRobberyPreset(item: RealLandmark): boolean {
  if (ROBBERY_TYPES.has(item.blipType)) return true;
  if (item.tags.some((tag) => tag.toLowerCase() === "#pay'n'spray")) return true;
  const name = `${item.nameEn} ${item.rawTitle}`;
  return FENCE_RE.test(name) || TARGET_RE.test(item.nameEn);
}

export function matchesPreset(preset: QuickPreset, item: RealLandmark): boolean {
  switch (preset) {
    case 'robbery':
      return matchesRobberyPreset(item);
    case 'hidden':
      return item.category === 'hidden_spots';
  }
}
