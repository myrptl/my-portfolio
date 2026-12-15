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

/** The team-radio line in the hero, typed and cleared one character at a time. */
export const TYPEWRITER = Object.freeze({
  typeMs: 40,
  deleteMs: 18,
  holdMs: 2_200,
  startDelayMs: 3_600,
});

/** Number of start lights. Timing lives in tokens.css (--light-step, --light-hold). */
export const START_LIGHT_COUNT = 5;

/** Number of level bars in the team-radio indicator. */
export const RADIO_BAR_COUNT = 5;

/** The car's lap of the circuit map, for SVG animateMotion. */
export const LAP = Object.freeze({
  seconds: 9,
  // Length of the highlighted "fastest lap" segment, as a share of pathLength.
  trailLength: 14,
  pathLength: 100,
});
