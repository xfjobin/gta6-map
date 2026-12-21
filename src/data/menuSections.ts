/**
 * Sorts every place into the sections of the game's own map menu
 * (Personal, Story, Robberies, Activities, Exploration, Vehicles, Ammu-Nation, Style, Food & Drink),
 * plus Emergency & Civic and the gtadb Building Archive, by its icon type.
 */

import type { BlipIconType, LandmarkCategory, RealLandmark } from '../types/map';

const SECTION_BY_TYPE: Partial<Record<BlipIconType, LandmarkCategory>> = {
  safehouse: 'personal',
  hotel: 'personal',
  contact: 'story',
  contactcar: 'story',
  bank: 'weapons_crime',
  jewelry: 'weapons_crime',
  loans: 'weapons_crime',
  towatm: 'weapons_crime',
  atm: 'weapons_crime',
  safe: 'weapons_crime',
  illegal: 'weapons_crime',
  compound: 'weapons_crime',
  fence: 'weapons_crime',
  racetrack: 'activities',
  race: 'activities',
  stunt: 'activities',
  basejump: 'activities',
  drone: 'activities',
  knifeflight: 'activities',
  bridge: 'activities',
  range: 'activities',
  sport: 'activities',
  gym: 'activities',
  golf: 'activities',
  fishing: 'activities',
  arcade: 'activities',
  pool: 'activities',
  carmeet: 'activities',
  nightclub: 'activities',
  stripclub: 'activities',
  event: 'landmarks_events',
  mystery: 'landmarks_events',
  animal: 'landmarks_events',
  landmark: 'landmarks_events',
  enterable: 'landmarks_events',
  card: 'landmarks_events',
  streetart: 'landmarks_events',
  flamingo: 'landmarks_events',
  doubloon: 'landmarks_events',
  treasure: 'landmarks_events',
  watch: 'landmarks_events',
  meditation: 'landmarks_events',
  meteorite: 'landmarks_events',
  mural: 'landmarks_events',
  playlist: 'landmarks_events',
  reading: 'landmarks_events',
  magazine: 'landmarks_events',
  scoop: 'landmarks_events',
  underwater: 'landmarks_events',
  waink: 'landmarks_events',
  modshop: 'vehicle_services',
  spray: 'vehicle_services',
  gas: 'vehicle_services',
  carwash: 'vehicle_services',
  evcharger: 'vehicle_services',
  garage: 'vehicle_services',
  vehicle: 'vehicle_services',
  transit: 'vehicle_services',
  busstop: 'vehicle_services',
  airport: 'vehicle_services',
  marina: 'vehicle_services',
  gun: 'ammunation',
  pawn: 'ammunation',
  weapon: 'ammunation',
  clothes: 'shops_style',
  hair: 'shops_style',
  tattoo: 'shops_style',
  electronics: 'shops_style',
  shop: 'shops_style',
  food: 'food_nightlife',
  bar: 'food_nightlife',
  grocery: 'food_nightlife',
  liquor: 'food_nightlife',
  pharmacy: 'food_nightlife',
  police: 'emergency_gov',
  hospital: 'emergency_gov',
  fire: 'emergency_gov',
  prison: 'emergency_gov',
  civic: 'emergency_gov',
  building: 'world_buildings',
};

export function toMenuSection(item: RealLandmark): RealLandmark {
  if (item.blipType === 'tower') {
    // Control towers sit with airports; water, radio and cell towers are sights
    const category: LandmarkCategory = /control tower/i.test(item.nameEn) ? 'vehicle_services' : 'landmarks_events';
    return category === item.category ? item : { ...item, category };
  }
  const category = SECTION_BY_TYPE[item.blipType];
  if (!category || category === item.category) return item;
  return { ...item, category };
}
