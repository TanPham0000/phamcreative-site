// The numbers behind the page motion in motion.ts, in one place.
// On the local dev server the tuning panel (motion-tune.ts, open with ?tune)
// can override them; production always uses these values.
export type Motion = {
  ease: string;
  lerp: number; // smooth scroll: lower is floatier
  headDur: number; // headline lines rising, seconds
  headStagger: number; // between headline lines
  headBlur: number; // px of blur a line starts with
  headRise: number; // % of its own height a line rises from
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
  headStagger: 0.09,
  headBlur: 12,
  headRise: 60,
  revealDur: 1.2,
  revealY: 32,
  revealStagger: 0.07,
  heroScale: 1.14,
  heroDur: 2.6,
};

function load(): Motion {
  if (!import.meta.env.DEV) return DEFAULT_MOTION;
  try {
    return { ...DEFAULT_MOTION, ...JSON.parse(localStorage.getItem('pham-motion') ?? '{}') };
  } catch {
    return DEFAULT_MOTION;
  }
}

export const M = load();
