import resumeUrl from "@/assets/resume.pdf";
import { MAILTO_PREFIX, SpellAction } from "@/constants";
import { formatDateRange } from "@/utils";
import { education } from "./education";
import { experience } from "./experience";
import { hobbies } from "./hobbies";
import { houses } from "./houses";
import { profile } from "./profile";
import { projects } from "./projects";
import { skills } from "./skills";
import { activeSocials } from "./socials";

/**
 * Spells for the console. Every answer is built from the other data files,
 * so editing a job or a skill updates the console too.
 * A spell returns lines ({ text, href?, download? }) and may also trigger an action.
 * House spells receive the chosen house: run({ house }).
 */
const line = (text) => ({ text });
const emailLine = {
  text: profile.email,
  href: `${MAILTO_PREFIX}${profile.email}`,
};

const listed = [
  {
    incantation: "help",
    effect: "list the spells I know",
    run: () =>
      listed.map((spell) => line(`${spell.incantation} — ${spell.effect}`)),
  },
  {
    incantation: "revelio",
    effect: "reveal who I am",
    run: () => [
      line(`${profile.name}, ${profile.role} at ${profile.company}.`),
      line(profile.positioning),
    ],
  },
  {
    incantation: "accio projects",
    effect: "summon what I have built",
    run: () =>
      projects.map((project) => ({
        text: `${project.name}: ${project.kind}, for ${project.client}.`,
        href: project.url,
      })),
  },
  {
    incantation: "accio experience",
    effect: "summon my records of service",
    run: () =>
      experience.map((role) =>
        line(
          `${formatDateRange(role.start, role.end)}: ${role.title}, ${role.company}.`,
        ),
      ),
  },
  {
    incantation: "accio skills",
    effect: "open the spellbook",
    run: () =>
      skills.map((group) => line(`${group.title}: ${group.items.join(", ")}.`)),
  },
  {
    incantation: "accio education",
    effect: "summon my schooling",
    run: () =>
      education.map((item) =>
        line(`${item.year}: ${item.degree}, ${item.institution}.`),
      ),
  },
  {
    incantation: "accio hobbies",
    effect: "what I do off duty",
    run: () => [line(hobbies.map((hobby) => hobby.name).join(", ") + ".")],
  },
  {
    incantation: "accio resume",
    effect: "summon the PDF",
    run: () => [
      {
        text: profile.resumeFileName,
        href: resumeUrl,
        download: profile.resumeFileName,
      },
    ],
  },
  {
    incantation: "owl post",
    effect: "ways to reach me",
    run: () =>
      activeSocials.map((social) => ({
        text: social.label,
        href: social.href,
      })),
  },
  {
    incantation: "lumos",
    effect: "light the parchment",
    action: SpellAction.Light,
    run: () => [line("The page brightens.")],
  },
  {
    incantation: "nox",
    effect: "bring on the night",
    action: SpellAction.Dark,
    run: () => [line("The candles dim.")],
  },
  {
    incantation: "sorting hat",
    effect: "let the hat pick your house colours",
    action: SpellAction.House,
    run: ({ house }) => [
      line(`Hmm, difficult. Very difficult… ${house.name}!`),
      line(house.trait),
    ],
  },
  {
    incantation: "obliviate",
    effect: "clear the console",
    action: SpellAction.Clear,
  },
];

// Typing a house name switches to its colours. Not listed in help; the hat is.
const houseSpells = houses.map((house) => ({
  incantation: house.id,
  action: SpellAction.House,
  house: house.id,
  run: () => [line(`Colours changed to ${house.name}.`), line(house.trait)],
}));

// Not listed in help.
const hidden = [
  {
    incantation: "alohomora",
    run: () => [
      line("Nothing is locked here. My inbox is open too:"),
      emailLine,
    ],
  },
  {
    incantation: "expecto patronum",
    run: () => [
      line(
        "A silvery reducer bursts from the wand. It is pure, and it has no side effects.",
      ),
    ],
  },
  {
    incantation: "kiro",
    run: () => [line("Not a spell, but close. The steering file is loaded.")],
  },
];

// Short forms visitors are likely to try.
const aliases = {
  accio: "accio resume",
  "accio cv": "accio resume",
  "accio résumé": "accio resume",
  clear: "obliviate",
  "sorting hat?": "sorting hat",
  hat: "sorting hat",
};

const byIncantation = Object.fromEntries(
  [...listed, ...houseSpells, ...hidden].map((spell) => [
    spell.incantation,
    spell,
  ]),
);

/** Finds a spell by what the visitor typed, ignoring case and extra spaces. */
export function findSpell(input) {
  const key = input.trim().toLowerCase().replace(/\s+/g, " ");
  return byIncantation[aliases[key] ?? key];
}
