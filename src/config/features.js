/** Feature flags. Flip a value to switch the feature site-wide. */
export const features = Object.freeze({
  // Shows the Lumos/Nox switch. With it off, everyone gets DEFAULT_THEME.
  themeToggle: true,
  // Shows the four house colour swatches. With it off, everyone gets DEFAULT_HOUSE.
  houseSwitcher: true,
  // Scroll reveals, hero sparkles, the footprint trail and the quill line.
  animations: true,
  localClock: true,
  // The spell console in the contact section.
  spellbook: true,
});
