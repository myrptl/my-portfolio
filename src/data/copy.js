/** Interface strings used by components. */
export const copy = Object.freeze({
  skipToContent: "Skip to content",
  navLabel: "Sectors",
  homeSuffix: ", back to the start",
  present: "Present",
  rangeSeparator: " – ",
  sector: (number) => `Sector ${number}`,
  localTime: (time, city) => `${time} ${city}`,
  opensInNewTab: "(opens in a new tab)",
  theme: {
    day: "Day race",
    night: "Night race",
    // Spoken names start with the visible text so voice control works.
    toDay: "Day race: switch to the light theme",
    toNight: "Night race: switch to the dark theme",
  },
  intro: {
    kicker: "Senior Software Engineer · Monocept",
    lightsOut: "Lights out and away we go",
    radioLabel: "Team radio",
    linksLabel: "Contact links",
    driverCardTitle: "Driver profile",
    driverCardLabel: "Quick facts",
    circuitTitle: "Home circuit",
  },
  project: {
    round: (number) => `Round ${number}`,
    independent: "Independent project",
    visit: "Visit the live site",
    problem: "The problem",
    built: "What I built",
    stack: "Car setup",
    outcome: "Result",
  },
  experience: {
    current: "Current team",
  },
  education: {
    certifications: "Certifications",
  },
  hobbies: {
    featured: "Favourite",
  },
  contact: {
    lead: "If you have a frontend problem with vague requirements attached, get on the radio. Email works just as well.",
    elsewhere: "Elsewhere",
    resume: "Download résumé",
    resumeMeta: "PDF",
  },
  radio: {
    title: "Team radio",
    heading: "Or get on the radio",
    hint: "Radio check. Try help, whoami, box box, or resume.",
    inputLabel: "Radio message",
    logLabel: "Radio replies",
    you: "You",
    pit: "Pit",
    notFound: (call) => `Say again? “${call}” is not on the board. Type help.`,
  },
  footer: {
    signature: "Chequered flag. Thanks for watching.",
    disclaimer:
      "An unofficial fan theme. Not affiliated with Formula 1, Red Bull Racing or Max Verstappen.",
    colophon:
      "Set in Titillium Web and JetBrains Mono. Built with React and Vite.",
    toTop: "Back to the grid",
  },
});
