import { describe, expect, it } from 'vitest';
import rawExtra from '../../public/data/gta6help-places.json';
import { ALL_BLIP_ICON_TYPES, DEFAULT_ON_CATEGORIES } from './categories';
import { HIDDEN_LANDMARKS, HIDDEN_TYPES, withHiddenSpots } from './hiddenSpots';
import { matchesPreset } from './presets';
import type { ExtraPlacesFile } from './gta6help';
import type { LandmarksDataset } from '../types/map';

const extra = rawExtra as unknown as ExtraPlacesFile;

describe('Hidden spots', () => {
  it('has 30 spots plus the 2 email clues, with new ids', () => {
    expect(HIDDEN_LANDMARKS.filter((i) => i.blipType !== 'hidden_clue')).toHaveLength(30);
    expect(HIDDEN_LANDMARKS).toHaveLength(32);
    const taken = new Set(extra.places.map((p) => p.id));
    const ids = new Set(HIDDEN_LANDMARKS.map((i) => i.id));
    expect(ids.size).toBe(32);
    for (const item of HIDDEN_LANDMARKS) {
      expect(taken.has(item.id)).toBe(false);
      expect(ALL_BLIP_ICON_TYPES).toContain(item.blipType);
      expect(HIDDEN_TYPES.has(item.blipType)).toBe(true);
      expect(item.payout).toBeTruthy();
      for (const link of item.linkedIds ?? []) expect(ids.has(link)).toBe(true);
    }
  });

  it('sits on the same coordinates as places the map already has', () => {
    const at = (id: string) => HIDDEN_LANDMARKS.find((i) => i.id === id)!.coords;
    const near = (id: string, name: RegExp, metres: number) => {
      const { gx, gy } = at(id);
      const hit = extra.places.some((p) => name.test(p.n) && Math.hypot(p.x - gx, p.y - gy) <= metres);
      expect(hit, `${id} near ${name}`).toBe(true);
    };
    near('hidden-stallion', /Emancipator Stallion/, 5); // west
    near('hidden-bunker', /Big Pine Bunker/, 5); // southwest
    near('hidden-crab', /Giant Crab: Research Station/, 40); // south
    near('hidden-weedfarm', /Serena - Bronze/, 5); // north
    near('hidden-apt12', /Safe/, 40); // Vice City
    near('hidden-email-b', /Poppers Convenience/, 5); // Watson Bay
    near('hidden-sawmill', /Robbie Stine - Silver/, 40); // northwest
    near('hidden-coquette', /Lionel Taber/, 5); // Key Lento
    near('hidden-sunrise', /Anthony Herndon - Gold/, 5); // Tequesta
  });

  it('is on by default, joins both lists and is alone in its own view', () => {
    expect(DEFAULT_ON_CATEGORIES).toContain('hidden_spots');
    const base = { meta: { totalCount: 0, namedCount: 0 }, areas: [], landmarks: [], extraLandmarks: [] } as unknown as LandmarksDataset;
    const data = withHiddenSpots(base);
    expect(data.landmarks).toHaveLength(32);
    expect(data.extraLandmarks).toHaveLength(32);
    expect(data.landmarks.every((i) => matchesPreset('hidden', i))).toBe(true);
  });
});
