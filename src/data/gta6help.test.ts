import { describe, expect, it } from 'vitest';
import rawExtra from '../../public/data/gta6help-places.json';
import { ALL_BLIP_ICON_TYPES, LANDMARK_CATEGORIES } from './categories';
import { mapExtraCategory, mergeExtraPlaces, type ExtraPlacesFile, type ExtraPlaceRow } from './gta6help';
import type { RealLandmark } from '../types/map';

const file = rawExtra as unknown as ExtraPlacesFile;

const core: RealLandmark = {
  id: 'L1', rawTitle: 'Fleeca', nameEn: 'Fleeca', nameZh: 'Fleeca', isNamed: true, isEnterable: false,
  isUnconfirmed: false, areaEn: 'Vice Beach', areaZh: 'Vice Beach', districtEn: '', districtZh: '',
  coords: { gx: 100, gy: 100 }, category: 'shops_style', blipType: 'bank', lodPriority: 2, tags: [],
};

describe('GTA6Help extra places', () => {
  it('has places with ids, coords and known categories and icons', () => {
    expect(file.places.length).toBeGreaterThan(5000);
    const ids = new Set<string>();
    const cats = new Set(LANDMARK_CATEGORIES.map((c) => c.id));
    const types = new Set(ALL_BLIP_ICON_TYPES);
    for (const p of file.places) {
      expect(ids.has(p.id)).toBe(false);
      ids.add(p.id);
      expect(Number.isFinite(p.x) && Number.isFinite(p.y)).toBe(true);
      const [cat, type] = mapExtraCategory(p.c);
      expect(cats.has(cat)).toBe(true);
      expect(types.has(type)).toBe(true);
      expect(['gtavimap', 'gta6help']).toContain(p.s);
    }
  });

  it('drops a place gtadb already has and keeps collectibles', () => {
    const rows: ExtraPlaceRow[] = [
      { id: 'H1', n: 'Fleeca - Washington Beach', c: 'banks', x: 150, y: 120, a: 'Vice Beach', s: 'gtavimap' },
      { id: 'H2', n: 'Safe', c: 'safes', x: 100, y: 100, a: 'Vice Beach', s: 'gtavimap', note: 'Code 1234' },
      { id: 'H3', n: 'Meteorite Fragment', c: 'meteorites', x: 101, y: 101, a: 'Vice Beach', s: 'gtavimap' },
      { id: 'H4', n: 'Maze Bank', c: 'banks', x: 2000, y: 2000, a: 'Vice Beach', s: 'gtavimap' },
    ];
    const kept = mergeExtraPlaces([core], rows).map((l) => l.id);
    expect(kept).toEqual(['H2', 'H3', 'H4']);
  });
});
