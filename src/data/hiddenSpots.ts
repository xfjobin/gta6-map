/**
 * "Hidden spots": 30 robberies, stashes, cars and guns that the in-game map doesn't show,
 * collected on Dec 26, 2026, plus the 2 email clues the Evergreen Cabin needs.
 * Kept in the code (not in public/data) so a phone never pairs a new app with an old copy of the list.
 * `area` is a radius in metres: only the area is known, so the map draws a circle.
 */

import type { BlipIconType, LandmarksDataset, RealLandmark } from '../types/map';

interface HiddenSpotRow {
  id: string;
  type: 'hidden_money' | 'hidden_drugs' | 'hidden_cars' | 'hidden_guns' | 'hidden_clue';
  name: string;
  payout: string;
  where: string;
  how?: string[];
  x: number;
  y: number;
  area?: number;
  links?: string[];
}

export const HIDDEN_SPOTS: readonly HiddenSpotRow[] = [
  { id: 'hidden-evergreen', type: 'hidden_money', name: 'Evergreen Cabin', payout: '$67,200', where: 'Lake Tallaloko resort, upstairs locked room', how: ['Photograph emails A and B first', 'Code 7304'], x: -1950, y: 7030, area: 260, links: ['hidden-email-a', 'hidden-email-b'] },
  { id: 'hidden-hyde', type: 'hidden_money', name: 'Hyde Island', payout: '$30,000', where: 'Northernmost island, walk inland', how: ['Go alone, at night'], x: -2650, y: 8850, area: 650 },
  { id: 'hidden-hailes', type: 'hidden_money', name: 'Mount Hailes golf club', payout: 'Up to $23,000', where: 'Small office north of the clubhouse', how: ['Safe 1818'], x: -1157, y: 5335 },
  { id: 'hidden-coastguard', type: 'hidden_money', name: 'Coast Guard base', payout: 'Up to $16,195', where: 'By the causeway, above Port Vice City', how: ['Extra cash on top of the watchtower'], x: 1095, y: -24 },
  { id: 'hidden-hamletpd', type: 'hidden_money', name: 'Hamlet police station', payout: 'Up to $14,700', where: 'Across from the Sequoia theatre', x: -2660, y: -3525 },
  { id: 'hidden-teddy', type: 'hidden_money', name: 'Teddy bear warehouse', payout: 'Up to $14,400', where: 'Red building by the 3 square ponds, Hamlet', x: -1837, y: -2876 },
  { id: 'hidden-undaunted', type: 'hidden_money', name: 'The Undaunted', payout: '$12,800', where: 'Ghost yacht at sea, west of Bobcat Key', how: ['Unique SMG on the seabed under it'], x: -7150, y: -3200, area: 1000 },
  { id: 'hidden-crab', type: 'hidden_money', name: 'Crab outpost', payout: '$11,000', where: 'Stilt cabins in the Pelican Valley swamp', how: ['PC: CLEAVES', 'Safe 0072, boathouse 0212'], x: -3990, y: -4114 },
  { id: 'hidden-nancy', type: 'hidden_money', name: "Nancy's garage", payout: '$10,000', where: 'Green garage on the shore, northeast of Grayson', how: ['Push the radio tower hut door, Manifest Canyon', '5 in-game days later, read its PC', 'Then 6156'], x: -4330, y: 8100, area: 700 },
  { id: 'hidden-millport', type: 'hidden_money', name: 'Millport docks', payout: '$10,000', where: 'Top yellow container of the tall stack', how: ['Land a helicopter on it'], x: -820, y: 6990, area: 200 },
  { id: 'hidden-sawmill', type: 'hidden_money', name: 'Stone Hills Sawmill', payout: '$9,000', where: 'Long building, southwest Lummox hills', how: ['Office up the ladder'], x: -4030, y: 6875 },
  { id: 'hidden-donnie', type: 'hidden_money', name: "Donnie's stash", payout: '$2,600', where: 'SBW hangar, Southwind, facing Mile Zero', how: ['On top of the back office, by the flag'], x: -6480, y: -6348, area: 230 },
  { id: 'hidden-apt12', type: 'hidden_money', name: 'Apartment 12', payout: '$2,000', where: 'Alley behind the sneaker shop, La Perle', how: ['Kitchen safe, try 4124'], x: -979, y: 1495 },
  { id: 'hidden-parrot', type: 'hidden_money', name: 'Parrot stash', payout: '$1,300', where: 'Behind Three Sheets Liquor, Key Lento', how: ['White wall vent by the generator'], x: -2460, y: -5981 },

  { id: 'hidden-freighter', type: 'hidden_drugs', name: 'Sunken freighter', payout: '$10,800', where: 'Yellow bow above water, off Watson Bay', how: ['Cocaine in hold 21', 'Bridge safe 0521'], x: -6495, y: -4400 },
  { id: 'hidden-weedfarm', type: 'hidden_drugs', name: 'Weed farm', payout: '$6,600', where: 'Red barn, east of Kalaga Reservoir', x: -2441, y: 6472 },
  { id: 'hidden-portcrate', type: 'hidden_drugs', name: 'Port Vice City crate', payout: '$4,800', where: 'Yellow container, northeast corner of the port', x: 1050, y: -330, area: 260 },
  { id: 'hidden-whale', type: 'hidden_drugs', name: 'Exploding whale', payout: '$3,600', where: 'Tip of the beach, north of Capri', how: ['Walk up to it, it bursts'], x: -7450, y: 1880, area: 330 },
  { id: 'hidden-robot', type: 'hidden_drugs', name: 'Domestobot', payout: '$3,000', where: 'Machine shop under the highway, Balsero', how: ['Give it the finger: hold L2, press R1'], x: -1720, y: 355, area: 140 },

  { id: 'hidden-dolos', type: 'hidden_cars', name: 'Dolos Car Rental', payout: '$49,940', where: 'Crosstown, facing the police station', how: ['3 cars, the 3rd is outside'], x: -770, y: 888 },
  { id: 'hidden-blackwidow', type: 'hidden_cars', name: 'Black Widow Emerus', payout: '$30,000', where: 'Port Vice City docks, container D-38', x: 1220, y: -470, area: 260 },
  { id: 'hidden-coquette', type: 'hidden_cars', name: 'Spiderweb Coquette', payout: '$11,200', where: 'Yellow party house, Dolphin Drive, Key Lento', how: ['Garage 092319'], x: -1860, y: -5339 },
  { id: 'hidden-stallion', type: 'hidden_cars', name: 'Bulletproof Stallion', payout: 'Keep it', where: 'Small wooden garage, west of Ambrosia', how: ['Garage 120113'], x: -3591, y: 3992 },
  { id: 'hidden-ganado', type: 'hidden_cars', name: "Jason's '70 Ganado", payout: 'Free car', where: 'McClane Garage, East Hamlet', x: -2349, y: -3426 },

  { id: 'hidden-bluegrass', type: 'hidden_guns', name: 'Bluegrass warehouse', payout: '11 guns', where: 'Big blue door under the rail bridge', how: ['Both characters at the door, swap until it opens'], x: -2560, y: -1950, area: 280 },
  { id: 'hidden-trailer', type: 'hidden_guns', name: 'Antenna trailer', payout: 'Rocket launcher', where: 'Junkyard facing Griffin Range, Balsero', how: ['Hatch in the floor'], x: -2400, y: 1170, area: 160 },
  { id: 'hidden-blackeagle', type: 'hidden_guns', name: 'Black Eagle warehouse', payout: '2 unique guns', where: 'Beside the gun shop, Balsero', how: ['Door 789987, safe 031462'], x: -2610, y: 1391 },
  { id: 'hidden-sunrise', type: 'hidden_guns', name: 'Sunrise Motel garage', payout: 'Unique rifle', where: 'South shutter, Bayside Drive, Tequesta', how: ['Behind the wall of toilet paper'], x: -950, y: -941 },
  { id: 'hidden-prison', type: 'hidden_guns', name: 'Prison tunnel', payout: 'Unique pistol', where: 'Red barn just north of the state prison', how: ['Go alone'], x: -5040, y: 2180, area: 300 },
  { id: 'hidden-bunker', type: 'hidden_guns', name: 'Army bunker', payout: 'Tank', where: 'Hatch in the woods near Big Pine', how: ['Hatch 085355'], x: -5644, y: -1604 },

  { id: 'hidden-email-a', type: 'hidden_clue', name: 'Email A for Evergreen', payout: 'Opens Evergreen Cabin', where: 'Lab under a yellow buoy, west of Mile Zero', how: ['Photograph the email, scuba gear needed'], x: -8773, y: -6754, links: ['hidden-evergreen'] },
  { id: 'hidden-email-b', type: 'hidden_clue', name: 'Email B for Evergreen', payout: 'Opens Evergreen Cabin', where: 'Poppers Convenience back office, Watson Bay', how: ['Photograph the email on the left PC'], x: -4930, y: -3428, links: ['hidden-evergreen'] },
];

export const HIDDEN_TYPES: ReadonlySet<BlipIconType> = new Set<BlipIconType>([
  'hidden_money', 'hidden_drugs', 'hidden_cars', 'hidden_guns', 'hidden_clue',
]);

export function isHiddenSpot(item: Pick<RealLandmark, 'category'>): boolean {
  return item.category === 'hidden_spots';
}

export const HIDDEN_LANDMARKS: readonly RealLandmark[] = HIDDEN_SPOTS.map((row) => ({
  id: row.id,
  rawTitle: row.name,
  nameEn: row.name,
  nameZh: row.name,
  isNamed: true,
  isEnterable: false,
  isUnconfirmed: false,
  areaEn: row.where,
  areaZh: row.where,
  districtEn: '',
  districtZh: '',
  coords: { gx: row.x, gy: row.y },
  category: 'hidden_spots',
  blipType: row.type,
  lodPriority: 1,
  tags: [],
  source: 'hidden',
  payout: row.payout,
  how: row.how ?? [],
  areaRadius: row.area,
  linkedIds: row.links ?? [],
}));

/** Adds the hidden spots to both place lists (with and without gtadb buildings) */
export function withHiddenSpots(data: LandmarksDataset): LandmarksDataset {
  return {
    ...data,
    meta: {
      ...data.meta,
      totalCount: data.meta.totalCount + HIDDEN_LANDMARKS.length,
      namedCount: data.meta.namedCount + HIDDEN_LANDMARKS.length,
    },
    landmarks: [...data.landmarks, ...HIDDEN_LANDMARKS],
    ...(data.extraLandmarks ? { extraLandmarks: [...data.extraLandmarks, ...HIDDEN_LANDMARKS] } : {}),
  };
}
