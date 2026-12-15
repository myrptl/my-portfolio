export const Theme = Object.freeze({
  Light: "light",
  Dark: "dark",
});

/** Visitors get this until they pick a theme with the toggle. */
export const DEFAULT_THEME = Theme.Dark;

export const THEME_ATTRIBUTE = "data-theme";
export const THEME_STORAGE_KEY = "portfolio:theme";
export const PREFERS_REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
