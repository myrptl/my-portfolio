import { IconName } from "../constants/icons.js";
import { SectionId } from "../constants/sections.js";

/**
 * `number` is the sector number, `kicker` the racing line above the title,
 * `label` the short nav name. Titles stay plain so the page is clear to anyone.
 */
export const sections = Object.freeze({
  [SectionId.Work]: {
    number: "01",
    label: "Work",
    kicker: "Race wins",
    title: "What I have built",
    icon: IconName.Trophy,
  },
  [SectionId.Experience]: {
    number: "02",
    label: "Experience",
    kicker: "Team history",
    title: "Where I have worked",
    icon: IconName.Helmet,
  },
  [SectionId.Skills]: {
    number: "03",
    label: "Skills",
    kicker: "The setup sheet",
    title: "What I work with",
    icon: IconName.Wrench,
  },
  [SectionId.Education]: {
    number: "04",
    label: "Education",
    kicker: "Junior formula",
    title: "Education",
    icon: IconName.Graduation,
  },
  [SectionId.Hobbies]: {
    number: "05",
    label: "Off track",
    kicker: "Off the track",
    title: "When I am not coding",
    icon: IconName.RaceFlag,
  },
  [SectionId.Contact]: {
    number: "06",
    label: "Contact",
    kicker: "Pit wall",
    title: "Get in touch",
    icon: IconName.Headset,
  },
});
