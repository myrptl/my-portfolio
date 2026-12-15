/** `experienceId` links a project to its role in experience.js, so dates and company live in one place. */
export const projects = Object.freeze([
  {
    id: "mpower",
    experienceId: "monocept",
    name: "mPower",
    kind: "Agent management platform",
    client: "Axis Max Life Insurance Limited",
    problem:
      "A business-critical platform for insurance agents, with intricate data flows and goals that were often unclear when work started.",
    built: [
      "The React/Redux frontend: logic-driven dashboards, dynamic PDF reports, cross-platform deep links and role-based approval workflows.",
      "Working prototypes and requirement models for stakeholder meetings, so fuzzy objectives were settled before they became late scope creep.",
      "A move from legacy API code to secure, encrypted APIs, plus fixes for critical VAPT and dependency findings.",
      "Steering files, agent memory and MCP integrations so Kiro follows our architecture and drafts MR descriptions and release notes.",
    ],
    stack: [
      "React",
      "Redux",
      "AWS DynamoDB",
      "S3",
      "CloudWatch",
      "AWS Kiro",
      "MCP",
    ],
    outcome:
      "Agent-assisted development on this codebase cut delivery time by 35–40%.",
  },
  {
    id: "juggernaut-books",
    experienceId: "chlomotech",
    name: "Juggernaut Books",
    kind: "Book-writing platform",
    client: "Juggernaut Books, via Chlomotech",
    problem:
      "A writing platform that had to scale, built from broad product requirements in short development cycles.",
    built: [
      "The frontend, from first component to release. I owned the full lifecycle of its modular React.js UI.",
      "Interfaces worked out directly with business stakeholders, turning product requirements into usable screens.",
    ],
    stack: ["React.js", "JavaScript"],
  },
]);
