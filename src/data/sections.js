import { IconName } from "../constants/icons.js";
import { SectionId } from "../constants/sections.js";

/** `command` is the shell line printed above each section title. */
export const sections = Object.freeze({
  [SectionId.Work]: {
    number: "01",
    label: "work",
    title: "What I have built",
    command: "ls ~/projects",
    icon: IconName.Folder,
  },
  [SectionId.Experience]: {
    number: "02",
    label: "experience",
    title: "Where I have worked",
    command: "cat experience.log",
    icon: IconName.Briefcase,
  },
  [SectionId.Skills]: {
    number: "03",
    label: "skills",
    title: "What I work with",
    command: "cat skills.yml",
    icon: IconName.Layers,
  },
  [SectionId.Education]: {
    number: "04",
    label: "education",
    title: "Education",
    command: "cat education.txt",
    icon: IconName.Graduation,
  },
  [SectionId.Contact]: {
    number: "05",
    label: "contact",
    title: "Get in touch",
    command: "./contact.sh",
    icon: IconName.Mail,
  },
});
