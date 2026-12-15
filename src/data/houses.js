import { House } from "../constants/house.js";

/**
 * The four house colour schemes, in switcher order.
 * `trait` is the Sorting Hat's one-line verdict. Swatch colours live in tokens.css.
 */
export const houses = Object.freeze([
  {
    id: House.Gryffindor,
    name: "Gryffindor",
    trait: "Brave enough to ship on a Friday. Scarlet and gold it is.",
  },
  {
    id: House.Slytherin,
    name: "Slytherin",
    trait: "Ambitious, and always three refactors ahead. Green and silver.",
  },
  {
    id: House.Ravenclaw,
    name: "Ravenclaw",
    trait: "Reads the docs before writing the code. Blue and bronze.",
  },
  {
    id: House.Hufflepuff,
    name: "Hufflepuff",
    trait: "Loyal to the team, kind in code review. Yellow and black.",
  },
]);

export const housesById = Object.freeze(
  Object.fromEntries(houses.map((house) => [house.id, house])),
);
