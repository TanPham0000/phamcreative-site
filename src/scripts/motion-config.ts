// The numbers behind the page motion in motion.ts, in one place.
export type Motion = {
  ease: string;
  lerp: number; // smooth scroll: lower is floatier
  headDur: number; // headline fading up, seconds
  headRise: number; // px it travels
  revealDur: number; // blocks fading up into view
  revealY: number; // px they travel
  revealStagger: number; // between blocks in one row
  heroScale: number; // hero photo starts this much zoomed in
  heroDur: number; // and settles over this many seconds
};

export const DEFAULT_MOTION: Motion = {
  ease: 'expo.out',
  lerp: 0.1,
  headDur: 1.3,
  headRise: 28,
  revealDur: 1.2,
  revealY: 32,
  revealStagger: 0.07,
  heroScale: 1.14,
  heroDur: 2.6,
};

export const M: Motion = DEFAULT_MOTION;
