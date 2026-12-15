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

/** Typed status line in the hero. */
export const TYPEWRITER = Object.freeze({
  typeMs: 45,
  deleteMs: 22,
  holdMs: 2_200,
  startDelayMs: 600,
});

/** ASCII ocean drawn on the hero canvas. Sizes are CSS pixels, speeds are per second. */
export const WAVE = Object.freeze({
  cellSize: 14,
  fontScale: 0.85,
  fps: 30,
  maxDpr: 2,
  speed: 0.9,
  // Where the surface sits, as a fraction of canvas height, and how much it rolls.
  surface: 0.32,
  swellAmplitude: 0.16,
  swellFrequency: 0.09,
  chopAmplitude: 0.06,
  chopFrequency: 0.27,
  chopSpeed: 1.7,
  // Texture below the surface.
  grainFrequencyX: 0.45,
  grainFrequencyY: 0.7,
  grainSpeed: 2,
  // The pointer lifts the water near it.
  pointerRadius: 160,
  pointerLift: 0.18,
  minAlpha: 0.12,
  maxAlpha: 0.75,
  crestChar: "~",
  // Light to dense, used for depth below the surface.
  depthChars: Object.freeze([".", ":", "-", "=", "+", "*"]),
});

export const MS_PER_SECOND = 1_000;
