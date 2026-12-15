export const profile = Object.freeze({
  name: "Mayur Patel",
  givenName: "Mayur",
  familyName: "Patel",
  initials: "MP",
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
  // Lines the quill writes out one after another in the hero. Every line is a fact from the résumé.
  quillLines: [
    "building React/Redux frontends for enterprise teams",
    "shipping 35–40% faster with AWS Kiro",
    "turning vague requirements into working prototypes",
    "remediating VAPT and dependency vulnerabilities",
    "mentoring a team of frontend developers",
  ],
  // The registration card beside the intro. Playful labels, factual values.
  registration: [
    { label: "Role", value: "Senior Software Engineer" },
    { label: "Guild", value: "Monocept" },
    { label: "Years of practice", value: "6+" },
    { label: "Wand of choice", value: "React & Redux" },
    { label: "Familiar", value: "AWS Kiro" },
    { label: "Charm efficiency", value: "35–40% faster delivery" },
    { label: "Resides in", value: "Gurugram, India" },
  ],
  resumeFileName: "Mayur_Patel_Resume.pdf",
});
