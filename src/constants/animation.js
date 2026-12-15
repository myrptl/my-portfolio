/** Shared Framer Motion settings. Durations are in seconds, as Framer expects. */
export const MOTION_EASE = Object.freeze([0.22, 1, 0.36, 1]);
export const MOTION_DURATION = 0.7;
export const MOTION_STAGGER = 0.08;
export const MOTION_OFFSET_Y = 24;

export const REVEAL_VIEWPORT = Object.freeze({
  once: true,
  amount: 0.15,
});

export const revealVariants = Object.freeze({
  hidden: { opacity: 0, y: MOTION_OFFSET_Y },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATION,
      ease: MOTION_EASE,
      staggerChildren: MOTION_STAGGER,
    },
  },
});

/** A narrow band in the upper part of the viewport decides the active nav item. */
export const SCROLL_SPY_ROOT_MARGIN = "-30% 0px -65% 0px";

export const CLOCK_TICK_MS = 15_000;
export const TOAST_VISIBLE_MS = 4_500;
