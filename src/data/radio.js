import resumeUrl from "@/assets/resume.pdf";
import { MAILTO_PREFIX, RadioAction } from "@/constants";
import { formatDateRange } from "@/utils";
import { education } from "./education";
import { experience } from "./experience";
import { hobbies } from "./hobbies";
import { profile } from "./profile";
import { projects } from "./projects";
import { skills } from "./skills";
import { activeSocials } from "./socials";

/**
 * Radio calls for the console. Every reply is built from the other data files,
 * so editing a job or a skill updates the radio too.
 * A call returns lines ({ text, href?, download? }) and may also trigger an action.
 */
const line = (text) => ({ text });
const emailLine = {
  text: profile.email,
  href: `${MAILTO_PREFIX}${profile.email}`,
};

const listed = [
  {
    call: "help",
    effect: "list the radio calls",
    run: () => listed.map((entry) => line(`${entry.call} — ${entry.effect}`)),
  },
  {
    call: "whoami",
    effect: "driver profile",
    run: () => [
      line(`${profile.name}, ${profile.role} at ${profile.company}.`),
      line(profile.positioning),
    ],
  },
  {
    call: "projects",
    effect: "race wins",
    run: () =>
      projects.map((project) => ({
        text: `${project.name}: ${project.kind}, for ${project.client}.`,
        href: project.url,
      })),
  },
  {
    call: "experience",
    effect: "team history",
    run: () =>
      experience.map((role) =>
        line(
          `${formatDateRange(role.start, role.end)}: ${role.title}, ${role.company}.`,
        ),
      ),
  },
  {
    call: "skills",
    effect: "the setup sheet",
    run: () =>
      skills.map((group) => line(`${group.title}: ${group.items.join(", ")}.`)),
  },
  {
    call: "education",
    effect: "junior formula",
    run: () =>
      education.map((item) =>
        line(`${item.year}: ${item.degree}, ${item.institution}.`),
      ),
  },
  {
    call: "hobbies",
    effect: "off the track",
    run: () => [line(hobbies.map((hobby) => hobby.name).join(", ") + ".")],
  },
  {
    call: "resume",
    effect: "box for the PDF",
    run: () => [
      {
        text: profile.resumeFileName,
        href: resumeUrl,
        download: profile.resumeFileName,
      },
    ],
  },
  {
    call: "contact",
    effect: "ways to reach me",
    run: () =>
      activeSocials.map((social) => ({
        text: social.label,
        href: social.href,
      })),
  },
  {
    call: "day",
    effect: "switch to the day race",
    action: RadioAction.Day,
    run: () => [line("Copy. Track lights on.")],
  },
  {
    call: "night",
    effect: "switch to the night race",
    action: RadioAction.Night,
    run: () => [line("Copy. Under the floodlights.")],
  },
  {
    call: "clear",
    effect: "clear the radio",
    action: RadioAction.Clear,
  },
];

// Not listed in help.
const hidden = [
  {
    call: "box box",
    run: () => [
      line("Box, box. Pit lane is open, and so is my inbox:"),
      emailLine,
    ],
  },
  {
    call: "max",
    run: () => [line("Simply lovely. Max Verstappen is my driver.")],
  },
  {
    call: "drs",
    run: () => [
      line("DRS enabled. With Kiro, delivery is already 35–40% faster."),
    ],
  },
  {
    call: "kiro",
    run: () => [line("Race engineer on the line. Steering file loaded.")],
  },
];

// Short forms visitors are likely to try.
const aliases = {
  cv: "resume",
  résumé: "resume",
  "radio check": "help",
  boxbox: "box box",
  "max verstappen": "max",
};

const byCall = Object.fromEntries(
  [...listed, ...hidden].map((entry) => [entry.call, entry]),
);

/** Finds a radio call by what the visitor typed, ignoring case and extra spaces. */
export function findCall(input) {
  const key = input.trim().toLowerCase().replace(/\s+/g, " ");
  return byCall[aliases[key] ?? key];
}
