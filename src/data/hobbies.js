import { IconName } from "../constants/icons.js";

/** `aside` is the playful line; `name` is the plain hobby. `featured` gets the wide livery card. */
export const hobbies = Object.freeze([
  {
    id: "f1",
    name: "Formula 1",
    aside:
      "Red Bull through and through, and Max Verstappen is my driver. Race weekends are blocked in my calendar.",
    icon: IconName.RaceFlag,
    featured: true,
  },
  {
    id: "marathons",
    name: "Marathon running",
    aside: "Long stints, steady pace, no pit stops.",
    icon: IconName.Runner,
  },
  {
    id: "football",
    name: "Football",
    aside: "The other weekend sport I never miss.",
    icon: IconName.Football,
  },
  {
    id: "reading",
    name: "Reading",
    aside: "Where I go between race weekends.",
    icon: IconName.Book,
  },
  {
    id: "hiking",
    name: "Hiking",
    aside: "All the elevation change of Eau Rouge, at a gentler speed.",
    icon: IconName.Mountain,
  },
  {
    id: "chess",
    name: "Chess",
    aside: "Strategy calls, one move at a time. Like an undercut, but slower.",
    icon: IconName.ChessPawn,
  },
]);
