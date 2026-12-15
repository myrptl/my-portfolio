import { IconName } from "../constants/icons.js";

/** `aside` is the playful line; `name` is the plain hobby. `featured` gets the wide card. Edit freely. */
export const hobbies = Object.freeze([
  {
    id: "f1",
    name: "Formula 1",
    aside:
      "Red Bull through and through, and Max Verstappen is my driver. The closest thing to a racing broom, and race weekends are blocked in my calendar.",
    icon: IconName.RaceFlag,
    featured: true,
  },
  {
    id: "marathons",
    name: "Marathon running",
    aside: "An endurance charm, cast one kilometre at a time.",
    icon: IconName.Runner,
  },
  {
    id: "football",
    name: "Football",
    aside: "Quidditch for the rest of us. No brooms, same passion.",
    icon: IconName.Football,
  },
  {
    id: "reading",
    name: "Reading",
    aside: "The library is always open, and nothing is restricted.",
    icon: IconName.Book,
  },
  {
    id: "hiking",
    name: "Hiking",
    aside: "Off the castle grounds and up whatever trail is nearest.",
    icon: IconName.Mountain,
  },
  {
    id: "chess",
    name: "Chess",
    aside: "Wizard's chess, minus the smashed pieces.",
    icon: IconName.ChessPawn,
  },
]);
