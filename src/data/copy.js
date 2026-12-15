/** Interface strings used by components. */
export const copy = Object.freeze({
  skipToContent: "Skip to content",
  navLabel: "Sections",
  homeSuffix: ", back to top",
  present: "Present",
  rangeSeparator: " – ",
  localTime: (time, city) => `${time} ${city}`,
  opensInNewTab: "(opens in a new tab)",
  theme: {
    dark: "dark",
    light: "light",
    toDark: "Switch to dark theme",
    toLight: "Switch to light theme",
  },
  intro: {
    command: "whoami",
    statusPrefix: ">",
    linksLabel: "Contact links",
    readoutFile: "status.json",
    readoutLabel: "Quick facts",
  },
  project: {
    file: (id) => `~/projects/${id}`,
    problem: "problem",
    built: "what_i_built",
    stack: "stack",
    outcome: "outcome",
  },
  experience: {
    current: "current",
  },
  skills: {
    file: "skills.yml",
  },
  education: {
    certifications: "Certifications",
  },
  contact: {
    lead: "If you have a frontend problem with vague requirements attached, I would like to hear about it.",
    elsewhere: "Elsewhere",
    resume: "Download résumé",
    resumeMeta: "PDF",
  },
  terminal: {
    title: "guest@portfolio: ~",
    heading: "Or ask the terminal",
    hint: "Type help and press Enter.",
    inputLabel: "Terminal command",
    logLabel: "Terminal output",
    notFound: (command) =>
      `command not found: ${command}. Type help for the list.`,
  },
  footer: {
    colophon:
      "Set in JetBrains Mono and Space Grotesk. Built with React and Vite.",
    toTop: "back to top",
  },
});
