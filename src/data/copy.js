/** Interface strings used by components. */
export const copy = Object.freeze({
  skipToContent: "Skip to content",
  navLabel: "Chapters",
  homeSuffix: ", back to the beginning",
  present: "Present",
  rangeSeparator: " – ",
  chapter: (numeral) => `Chapter ${numeral}`,
  localTime: (time, city) => `${time} in ${city}`,
  opensInNewTab: "(opens in a new tab)",
  theme: {
    // Lumos lights the page (parchment), Nox puts it to night.
    lumos: "Lumos",
    nox: "Nox",
    toLight: "Lumos: switch to the parchment theme",
    toDark: "Nox: switch to the night theme",
  },
  house: {
    groupLabel: "House colours",
    choose: (name) => `${name} colours`,
  },
  intro: {
    kicker: "Senior Software Engineer · est. 2020",
    salutation: "Dear reader,",
    signOff: "Yours, in good code,",
    linksLabel: "Contact links",
    registrationTitle: "Registration of practice",
    registrationLabel: "Quick facts",
  },
  project: {
    independent: "Independent project",
    visit: "Visit the live site",
    folio: (numeral) => `Folio ${numeral}`,
    problem: "The problem",
    built: "What I built",
    stack: "Ingredients",
    outcome: "The result",
  },
  experience: {
    current: "Current post",
  },
  education: {
    certifications: "Certifications",
  },
  hobbies: {
    featured: "Favourite",
  },
  contact: {
    lead: "If you have a frontend problem with vague requirements attached, send an owl. Email works just as well.",
    elsewhere: "Elsewhere",
    resume: "Accio résumé",
    resumeMeta: "PDF download",
  },
  spellbook: {
    title: "The spell console",
    heading: "Or cast a spell",
    hint: "Your wand is ready. Try lumos, nox, sorting hat, accio resume, or help.",
    inputLabel: "Spell to cast",
    logLabel: "Spell results",
    notFound: (spell) => `“${spell}” fizzles. Type help for the spells I know.`,
  },
  footer: {
    signature: "The ink is dry. Thank you for reading.",
    disclaimer:
      "An unofficial, fan-styled theme. Not affiliated with or endorsed by J.K. Rowling or Warner Bros.",
    colophon: "Set in Cinzel and EB Garamond. Built with React and Vite.",
    toTop: "Back to the beginning",
  },
});
