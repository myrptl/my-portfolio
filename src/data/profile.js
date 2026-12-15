export const profile = Object.freeze({
  name: "Mayur Patel",
  givenName: "Mayur",
  familyName: "Patel",
  role: "Senior Software Engineer",
  company: "Monocept",
  location: "Gurugram, Haryana",
  city: "Gurugram",
  timeZone: "Asia/Kolkata",
  email: "myrptl65@gmail.com",
  // TODO: add a portrait at src/assets/portrait.jpg if you want one. The layout works without it.
  metaDescription:
    "Mayur Patel is a senior software engineer with 6+ years of React and Redux, building frontends for enterprise teams and working with AI agents every day.",
  positioning:
    "I build React frontends for enterprise teams, and I turn vague requirements into something people can click.",
  about: [
    "Six years of React and Redux, with enough AWS (DynamoDB, S3, CloudWatch) to unblock the team when a bug crosses over to the backend.",
    "I would rather prototype a requirement than argue about it. A working model in front of stakeholders is how I keep scope creep out of the last sprint.",
    "I also work with an AI agent every day, and I put real effort into teaching it how our team builds: steering files, persistent memory, MCP.",
  ],
  // Lines typed out one after another in the hero. Every line is a fact from the résumé.
  statusLines: [
    "building React/Redux frontends for enterprise teams",
    "shipping 35–40% faster with AWS Kiro",
    "turning vague requirements into working prototypes",
    "remediating VAPT and dependency vulnerabilities",
    "mentoring a team of frontend developers",
  ],
  // Key/value readout shown beside the intro, styled like a JSON file.
  readout: [
    { key: "role", value: "Senior Software Engineer" },
    { key: "company", value: "Monocept" },
    { key: "experience", value: "6+ years" },
    { key: "focus", value: "React, Redux, AWS" },
    { key: "agent", value: "AWS Kiro, daily" },
    { key: "based_in", value: "Gurugram, India" },
  ],
  resumeFileName: "Mayur_Patel_Resume.pdf",
});
