/** Feature flags. Flip a value to switch the feature site-wide. */
export const features = Object.freeze({
  // Shows the day/night race switch. With it off, everyone gets DEFAULT_THEME.
  themeToggle: true,
  // Scroll reveals, start lights, the circuit lap, kerbs, streaks and the radio line.
  animations: true,
  localClock: true,
  // The team-radio console in the contact section.
  teamRadio: true,
});
