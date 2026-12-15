import resumeUrl from "@/assets/resume.pdf";
import { TerminalAction } from "@/constants";
import { formatDateRange } from "@/utils";
import { education } from "./education";
import { experience } from "./experience";
import { profile } from "./profile";
import { projects } from "./projects";
import { skills } from "./skills";
import { activeSocials } from "./socials";

/**
 * Commands for the interactive terminal. Every answer is built from the other data files,
 * so editing a job or a skill updates the terminal too.
 * A command returns output lines ({ text, href?, download? }) or an action.
 */
const text = (value) => ({ text: value });

const commandList = [
  {
    name: "help",
    description: "list the commands",
    run: () =>
      commandList.map((command) =>
        text(`${command.name.padEnd(12)}${command.description}`),
      ),
  },
  {
    name: "whoami",
    description: "who is this",
    run: () => [
      text(`${profile.name}, ${profile.role} at ${profile.company}`),
      text(profile.positioning),
    ],
  },
  {
    name: "experience",
    description: "where I have worked",
    run: () =>
      experience.map((role) =>
        text(
          `${formatDateRange(role.start, role.end)}  ${role.title}, ${role.company}`,
        ),
      ),
  },
  {
    name: "projects",
    description: "what I have built",
    run: () =>
      projects.map((project) =>
        text(`${project.name}: ${project.kind}, ${project.client}`),
      ),
  },
  {
    name: "skills",
    description: "what I work with",
    run: () =>
      skills.map((group) => text(`${group.key}: ${group.items.join(", ")}`)),
  },
  {
    name: "education",
    description: "degree",
    run: () =>
      education.map((item) =>
        text(`${item.year}  ${item.degree}, ${item.institution}`),
      ),
  },
  {
    name: "contact",
    description: "how to reach me",
    run: () =>
      activeSocials.map((social) => ({
        text: social.label,
        href: social.href,
      })),
  },
  {
    name: "resume",
    description: "download the PDF",
    run: () => [
      {
        text: profile.resumeFileName,
        href: resumeUrl,
        download: profile.resumeFileName,
      },
    ],
  },
  {
    name: "theme",
    description: "switch dark and light",
    action: TerminalAction.ToggleTheme,
  },
  {
    name: "clear",
    description: "clear the screen",
    action: TerminalAction.Clear,
  },
];

// Not listed in help.
const hiddenCommands = [
  {
    name: "kiro",
    run: () => [
      text("Steering file loaded. The agent now knows you are nosy."),
    ],
  },
  {
    name: "sudo",
    run: () => [
      text("Nice try. No root here, but email works:"),
      { text: profile.email, href: `mailto:${profile.email}` },
    ],
  },
];

export const terminalCommands = Object.freeze(
  Object.fromEntries(
    [...commandList, ...hiddenCommands].map((command) => [
      command.name,
      command,
    ]),
  ),
);
