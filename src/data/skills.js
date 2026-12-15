import { IconName } from "../constants/icons.js";

/** `discipline` is the themed name shown beside the plain title. */
export const skills = Object.freeze([
  {
    id: "frontend",
    discipline: "Charms",
    title: "Frontend architecture",
    icon: IconName.Wand,
    items: [
      "React.js",
      "Redux",
      "JavaScript (ES6+)",
      "State management",
      "Reusable component design",
      "Responsive UI",
      "Axios",
      "Webpack",
    ],
  },
  {
    id: "cloud",
    discipline: "Apparition",
    title: "Cloud and full-stack",
    icon: IconName.Cloud,
    items: [
      "AWS DynamoDB",
      "AWS S3",
      "AWS CloudWatch",
      "AWS EC2",
      "AWS RDS",
      "AWS API Gateway",
      "REST API design",
    ],
  },
  {
    id: "ai-tools",
    discipline: "Divination",
    title: "AI and tooling",
    icon: IconName.CrystalBall,
    items: [
      "AWS Kiro (agentic engineering)",
      "Spec-driven development",
      "MCP integration",
      "Prompt and context engineering",
      "Steering files, agent memory",
      "Git",
      "Agile Scrum",
      "CI/CD exposure",
    ],
  },
  {
    id: "performance-security",
    discipline: "Defence against the dark arts",
    title: "Performance and security",
    icon: IconName.Shield,
    items: [
      "UI performance tuning",
      "Lighthouse optimisation",
      "VAPT remediation",
      "CSP",
      "Dependency scanning",
      "Debugging",
    ],
  },
]);
