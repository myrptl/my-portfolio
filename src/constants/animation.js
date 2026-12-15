/** Scroll reveals fire once an element is this visible. */
export const REVEAL_OPTIONS = Object.freeze({
  threshold: 0.12,
  rootMargin: "0px 0px -8% 0px",
});

export const REVEAL_CLASS = "reveal";
export const REVEAL_VISIBLE_CLASS = "is-visible";

/** A narrow band in the upper part of the viewport decides the active nav item. */
export const SCROLL_SPY_ROOT_MARGIN = "-30% 0px -65% 0px";

export const CLOCK_TICK_MS = 15_000;

/** The quill line in the hero, written and erased one letter at a time. */
export const TYPEWRITER = Object.freeze({
  typeMs: 55,
  deleteMs: 25,
  holdMs: 2_400,
  startDelayMs: 900,
});

/**
 * Candle-spark motes drifting up the hero, plus a trail that follows the pointer like a wand.
 * Sizes are CSS pixels, speeds are pixels per second.
 */
export const SPARKLE = Object.freeze({
  fps: 40,
  maxDpr: 2,
  // One mote per this many square pixels.
  areaPerMote: 9_000,
  maxMotes: 160,
  minRadius: 0.6,
  maxRadius: 2.2,
  minRise: 6,
  maxRise: 22,
  sway: 8,
  swayFrequency: 0.6,
  twinkleFrequency: 1.8,
  minAlpha: 0.15,
  maxAlpha: 0.85,
  // Radius above which a mote also gets a four-point glint.
  glintRadius: 1.7,
  glintScale: 3.2,
  // Wand trail
  maxTrail: 90,
  trailPerMove: 3,
  trailLife: 0.9,
  trailSpeed: 40,
  trailGravity: 30,
  trailRadius: 1.6,
});

export const MS_PER_SECOND = 1_000;
