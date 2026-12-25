// Camera plan for the multicam page: the TEDxAmsterdam 2026 setup at
// Pakhuis de Zwijger as it was filmed on 12 November (3D room + top view).
// Positions read from photos of the day; lens values only set the 3D view and are not shown.
import type { Lang } from '../i18n';

export interface Venue {
  name: string;
  hall: string;
  length: number;
  width: number;
  height: number;
  stage: { depth: number; width: number; height: number };
  balcony?: { depth: number; height: number; rows: number };
  riser?: { x: number; width: number; depth: number; height: number };
  seating: { rows: number; seatsPerSide: number; firstRowX: number; rowPitch: number; seatPitch: number; aisle: number };
  screenText: string[];
}

export interface Camera {
  id: number;
  role: string;
  short: string;
  pos: [number, number, number];
  target: [number, number, number];
  lens: number;
  body: string;
  op: string;
  base: number;
  roaming?: boolean;
  why: string;
}

export const venue: Venue = {
  name: 'Pakhuis de Zwijger',
  hall: 'Grote Zaal',
  length: 20,
  width: 15,
  height: 6,
  stage: { depth: 4, width: 9, height: 0.6 },
  balcony: { depth: 3, height: 3.5, rows: 3 },
  seating: { rows: 12, seatsPerSide: 9, firstRowX: -4.8, rowPitch: 0.9, seatPitch: 0.6, aisle: 0.8 },
  screenText: ['After Growth', 'TEDXAMSTERDAM 2026'],
};

type T = Record<Lang, string>;
const cams: (Omit<Camera, 'role' | 'short' | 'op' | 'why'> & { role: T; short: T; op: T; why: T })[] = [
  { id: 1, role: { en: 'Wide, balcony', nl: 'Totaal, balkon' }, short: { en: 'Balcony', nl: 'Balkon' }, pos: [7.3, 5.0, 3.4], target: [-8.4, 2.3, 0], lens: 50, body: 'Sony FX6', op: { en: 'Operated', nl: 'Bediend' }, base: 3.5,
    why: { en: 'The whole stage, the screen and the first rows.', nl: 'Het hele podium, het scherm en de eerste rijen.' } },
  { id: 2, role: { en: 'Medium, left of the hall', nl: 'Medium, links in de zaal' }, short: { en: 'Hall left', nl: 'Zaal links' }, pos: [0.6, 1.7, 6.7], target: [-8, 1.75, 0], lens: 100, body: 'Sony FX6', op: { en: 'Operated', nl: 'Bediend' }, base: 0,
    why: { en: 'The speaker, with the letters behind and the audience in front.', nl: 'De spreker, met de letters erachter en het publiek ervoor.' } },
  { id: 3, role: { en: 'Close-up, right of the hall', nl: 'Close-up, rechts in de zaal' }, short: { en: 'Hall right', nl: 'Zaal rechts' }, pos: [-1.6, 1.7, -6.7], target: [-8, 2.0, 0], lens: 155, body: 'Sony FX6', op: { en: 'Operated', nl: 'Bediend' }, base: 0,
    why: { en: 'The speaker’s face and hands.', nl: 'Het gezicht en de handen van de spreker.' } },
  { id: 4, role: { en: 'Aftermovie, roaming', nl: 'Aftermovie, rondlopend' }, short: { en: 'Roaming', nl: 'Rondlopend' }, pos: [4.9, 1.7, 0], target: [-6, 1.5, 0], lens: 24, body: 'Sony FX3', op: { en: 'Handheld', nl: 'Uit de hand' }, base: 0, roaming: true,
    why: { en: 'The audience, the foyer, the breaks and the interviews.', nl: 'Het publiek, de foyer, de pauzes en de interviews.' } },
];

export const cameras = (lang: Lang): Camera[] =>
  cams.map((c) => ({ ...c, role: c.role[lang], short: c.short[lang], op: c.op[lang], why: c.why[lang] }));

export const planText = {
  title: { en: 'The room, camera by camera', nl: 'De zaal, camera voor camera' },
  intro: {
    en: 'TEDxAmsterdam 2026 in the Grote Zaal of Pakhuis de Zwijger. Pick a camera to see its view.',
    nl: 'TEDxAmsterdam 2026 in de Grote Zaal van Pakhuis de Zwijger. Kies een camera om het beeld te zien.',
  },
  note: {
    en: 'Hall: 20 × 15 m. Camera spots matched by eye to photos of the day.',
    nl: 'Zaal: 20 × 15 m. Cameraplekken op het oog bepaald met foto’s van de dag.',
  },
  orbit: { en: '3D room', nl: '3D-zaal' },
  pov: { en: 'Camera view', nl: 'Camerabeeld' },
  top: { en: 'Top view', nl: 'Bovenaanzicht' },
  empty: { en: 'Empty', nl: 'Leeg' },
  full: { en: 'Full', nl: 'Vol' },
  load: { en: 'Load the 3D room', nl: 'Laad de 3D-zaal' },
  hint: { en: 'Drag to turn the room · click a camera', nl: 'Sleep om te draaien · klik op een camera' },
  zoom: { en: 'Scroll to zoom', nl: 'Scroll om te zoomen' },
  camera: { en: 'Camera', nl: 'Camera' },
  distance: { en: 'Distance', nl: 'Afstand' },
  toSubject: { en: 'm to the speaker', nl: 'm tot de spreker' },
};
