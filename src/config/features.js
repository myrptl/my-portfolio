/** Feature flags. Flip a value to switch the feature site-wide. */
export const features = Object.freeze({
  // Shows the dark/light switch. With it off, everyone gets DEFAULT_THEME.
  themeToggle: true,
  // Scroll reveals, the hero wave and the typed status line.
  animations: true,
  localClock: true,
  // The interactive terminal in the contact section.
  terminal: true,
});
