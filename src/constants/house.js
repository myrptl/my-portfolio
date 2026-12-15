/** House colour schemes. Each one has a parchment (light) and a night (dark) palette in tokens.css. */
export const House = Object.freeze({
  Gryffindor: "gryffindor",
  Slytherin: "slytherin",
  Ravenclaw: "ravenclaw",
  Hufflepuff: "hufflepuff",
});

/** Visitors get this until they pick a house. */
export const DEFAULT_HOUSE = House.Gryffindor;

export const HOUSE_ATTRIBUTE = "data-house";
export const HOUSE_STORAGE_KEY = "portfolio:house";
