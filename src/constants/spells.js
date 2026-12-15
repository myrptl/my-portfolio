/** Special effects a spell can ask for, instead of printing lines. */
export const SpellAction = Object.freeze({
  Clear: "clear",
  Light: "light",
  Dark: "dark",
  // Switches to the spell's `house`, or a random one when it has none (the Sorting Hat).
  House: "house",
});

export const SPELL_HISTORY_LIMIT = 30;
export const SPELL_INPUT_ID = "spell-input";
