// Camera plan for the multicam page: the TEDxAmsterdam 2026 setup at
// Pakhuis de Zwijger, ported from the TEDx proposal (3D room + top view).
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
  body: string;
  glass: string;
  pos: [number, number, number];
  target: [number, number, number];
  lens: number;
  lenses: number[];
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
  riser: { x: 6.4, width: 1.1, depth: 2.6, height: 1.0 },
  seating: { rows: 12, seatsPerSide: 9, firstRowX: -4.8, rowPitch: 0.9, seatPitch: 0.6, aisle: 0.8 },
  screenText: ['After Growth', 'TEDXAMSTERDAM 2026'],
};

type T = Record<Lang, string>;
const cams: (Omit<Camera, 'role' | 'short' | 'op' | 'why'> & { role: T; short: T; op: T; why: T })[] = [
  { id: 1, role: { en: 'Wide', nl: 'Totaal' }, short: { en: 'Wide', nl: 'Totaal' }, body: 'Sony FX6', glass: 'FE 24-70mm GM II', pos: [6.4, 2.45, -0.55], target: [-8.4, 2.45, 0], lens: 50, lenses: [24, 35, 50, 70], op: { en: 'Locked off', nl: 'Vast' }, base: 1.0,
    why: { en: 'Full stage and screen from a riser at the back. The safety angle every edit builds on.', nl: 'Het hele podium en scherm vanaf een verhoging achterin. De veilige hoek waar elke montage op bouwt.' } },
  { id: 2, role: { en: 'Medium, house left', nl: 'Medium, links' }, short: { en: 'Medium L', nl: 'Medium L' }, body: 'Sony FX3', glass: 'FE 70-200mm GM II', pos: [-3.1, 1.6, -6.3], target: [-8, 1.85, 0], lens: 85, lenses: [85, 135, 200], op: { en: 'Operated', nl: 'Bediend' }, base: 0,
    why: { en: 'Waist-up from the side aisle. Catches the speaker turning to the audience and the slides.', nl: 'Vanaf het middel vanuit het zijpad. Pakt de spreker die zich naar de zaal en de slides draait.' } },
  { id: 3, role: { en: 'Close-up', nl: 'Close-up' }, short: { en: 'Close-up', nl: 'Close-up' }, body: 'Sony FX6', glass: 'FE 100-400mm GM', pos: [6.4, 2.45, 0.55], target: [-8, 2.2, 0], lens: 400, lenses: [200, 300, 400], op: { en: 'Operated', nl: 'Bediend' }, base: 1.0,
    why: { en: 'Tight on the face from the back riser. A long lens keeps the camera out of the way.', nl: 'Strak op het gezicht vanaf de verhoging achterin. Een lange lens houdt de camera uit beeld.' } },
  { id: 4, role: { en: 'Second medium, house right', nl: 'Tweede medium, rechts' }, short: { en: 'Medium R', nl: 'Medium R' }, body: 'Sony FX3', glass: 'FE 70-200mm GM II', pos: [-3.1, 1.6, 6.3], target: [-8, 1.85, 0], lens: 85, lenses: [85, 135, 200], op: { en: 'Operated', nl: 'Bediend' }, base: 0,
    why: { en: 'Mirror of CAM 2, so every head turn has a clean angle.', nl: 'Spiegelbeeld van CAM 2, zodat elke draai van het hoofd een schone hoek heeft.' } },
  { id: 5, role: { en: 'High angle, balcony', nl: 'Hoog standpunt, balkon' }, short: { en: 'Balcony', nl: 'Balkon' }, body: 'Sony FX3', glass: 'FE 24-70mm GM II', pos: [7.35, 5.0, -6.9], target: [-6.5, 0.9, 0.6], lens: 35, lenses: [24, 35, 50], op: { en: 'Locked off', nl: 'Vast' }, base: 3.5,
    why: { en: 'Over the audience from the balcony. Shows the size of the room and doubles as the empty-to-full frame.', nl: 'Over het publiek vanaf het balkon. Laat de grootte van de zaal zien en werkt ook als shot van leeg naar vol.' } },
  { id: 6, role: { en: 'Aftermovie, roaming', nl: 'Aftermovie, rondlopend' }, short: { en: 'Roaming', nl: 'Rondlopend' }, body: 'Sony FX3 on gimbal', glass: 'FE 16-35mm GM II', pos: [-5.3, 1.6, -5.6], target: [2.5, 1.0, 1.8], lens: 24, lenses: [16, 24, 35], op: { en: 'Handheld', nl: 'Uit de hand' }, base: 0, roaming: true,
    why: { en: 'Audience reactions and the room during the talks, plus breaks, backstage and interviews.', nl: 'Reacties uit de zaal tijdens de talks, plus pauzes, backstage en interviews.' } },
];

export const cameras = (lang: Lang): Camera[] =>
  cams.map((c) => ({ ...c, role: c.role[lang], short: c.short[lang], op: c.op[lang], why: c.why[lang] }));

export const planText = {
  title: { en: 'Every angle, planned before the day', nl: 'Elke hoek gepland voor de dag zelf' },
  intro: {
    en: 'This is the camera plan we built for TEDxAmsterdam 2026 in the Grote Zaal at Pakhuis de Zwijger. Signature runs CAM 1 to 3, All-out adds CAM 4 to 6. Click a camera to see its lens and its view.',
    nl: 'Dit is het cameraplan dat we maakten voor TEDxAmsterdam 2026 in de Grote Zaal van Pakhuis de Zwijger. Signature draait CAM 1 tot 3, All-out voegt CAM 4 tot 6 toe. Klik op een camera om de lens en het beeld te zien.',
  },
  note: {
    en: 'Model built from the venue’s published specs: 20 × 15 m floor, 6 m ceiling, balcony.',
    nl: 'Model gebouwd op de gepubliceerde maten van de zaal: 20 × 15 m vloer, 6 m plafond, balkon.',
  },
  sync: {
    en: 'Tentacle Sync timecode on every camera and audio recorder, eight units in one set.',
    nl: 'Tentacle Sync-timecode op elke camera en audiorecorder, acht units in één set.',
  },
  orbit: { en: '3D room', nl: '3D-zaal' },
  pov: { en: 'Camera view', nl: 'Camerabeeld' },
  top: { en: 'Top view', nl: 'Bovenaanzicht' },
  empty: { en: 'Empty', nl: 'Leeg' },
  full: { en: 'Full', nl: 'Vol' },
  load: { en: 'Load the 3D room', nl: 'Laad de 3D-zaal' },
  hint: { en: 'Drag to turn the room · click a camera', nl: 'Sleep om te draaien · klik op een camera' },
  focal: { en: 'Focal length', nl: 'Brandpuntsafstand' },
  zoom: { en: 'Scroll to zoom', nl: 'Scroll om te zoomen' },
  body: { en: 'Body', nl: 'Body' },
  lens: { en: 'Lens', nl: 'Lens' },
  distance: { en: 'Distance', nl: 'Afstand' },
  frame: { en: 'Frame', nl: 'Beeld' },
  toSubject: { en: 'm to the speaker', nl: 'm tot de spreker' },
  tall: { en: 'm tall at the speaker', nl: 'm hoog bij de spreker' },
};
