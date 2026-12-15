import { IconName } from "../constants/icons.js";

/** `part` is the racing name shown above the plain title, like a line on a setup sheet. */
export const skills = Object.freeze([
  {
    id: "frontend",
    part: "Chassis",
    title: "Frontend architecture",
    icon: IconName.SteeringWheel,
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
    part: "Power unit",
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
    part: "Race engineering",
    title: "AI and tooling",
    icon: IconName.Headset,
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
    part: "Scrutineering",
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
