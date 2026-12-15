/**
 * `experienceId` links a project to its role in experience.js, so dates and company live in one place.
 * Independent projects have no `experienceId`; they show `url` as a live-site link instead.
 */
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
    id: "dharmesh-engineering",
    name: "Dharmesh Engineering",
    kind: "Company website",
    client: "Dharmesh Engineering, Bilimora, Gujarat",
    url: "https://www.dharmeshengineering.com/",
    problem:
      "A family-run precision machining business, making custom brass fittings and CNC-turned parts since 1999, needed a site that shows buyers exactly what it can make so they send a drawing and ask for a quote.",
    built: [
      "A single-page site with Home, About, Capabilities, Workshop and Contact sections, and a quote call to action in the header.",
      "The company story as a timeline: conventional lathes in 1999, exports to Australia from 2014, the first CNC machine in 2016, three CNC turning machines today.",
      "Capability pages a buyer can check against a drawing: machining operations, materials, thread standards (BSP, metric, UNF, NPT and more) and typical part sizes.",
      "A workshop inventory listing each CNC machine and the conventional equipment, plus page titles and descriptions written for search.",
    ],
    stack: ["React", "Vite", "CSS"],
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
