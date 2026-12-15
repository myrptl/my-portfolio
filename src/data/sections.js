import { IconName } from "../constants/icons.js";
import { SectionId } from "../constants/sections.js";

/**
 * `chapter` is the roman numeral, `kicker` the themed line above the title,
 * `label` the short nav name. Titles stay plain so the page is clear to anyone.
 */
export const sections = Object.freeze({
  [SectionId.Work]: {
    chapter: "I",
    label: "Work",
    kicker: "Charms & contraptions",
    title: "What I have built",
    icon: IconName.Wand,
  },
  [SectionId.Experience]: {
    chapter: "II",
    label: "Experience",
    kicker: "The records of service",
    title: "Where I have worked",
    icon: IconName.Castle,
  },
  [SectionId.Skills]: {
    chapter: "III",
    label: "Skills",
    kicker: "The spellbook",
    title: "What I work with",
    icon: IconName.Book,
  },
  [SectionId.Education]: {
    chapter: "IV",
    label: "Education",
    kicker: "Schooling & examinations",
    title: "Education",
    icon: IconName.Graduation,
  },
  [SectionId.Hobbies]: {
    chapter: "V",
    label: "Off duty",
    kicker: "Beyond the castle walls",
    title: "When I am not coding",
    icon: IconName.Map,
  },
  [SectionId.Contact]: {
    chapter: "VI",
    label: "Contact",
    kicker: "Owl post",
    title: "Get in touch",
    icon: IconName.Owl,
  },
});
