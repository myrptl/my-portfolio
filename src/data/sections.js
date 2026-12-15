import { SectionId } from "../constants/sections.js";

export const sections = Object.freeze({
  [SectionId.Work]: { number: "01", label: "Work", title: "Selected work" },
  [SectionId.Experience]: {
    number: "02",
    label: "Experience",
    title: "Where I have worked",
  },
  [SectionId.Skills]: {
    number: "03",
    label: "Skills",
    title: "What I work with",
  },
  [SectionId.Education]: {
    number: "04",
    label: "Education",
    title: "Education",
  },
  [SectionId.Contact]: {
    number: "05",
    label: "Contact",
    title: "Get in touch",
  },
});
