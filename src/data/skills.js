import { IconName } from "../constants/icons.js";

/** `key` is the YAML-style key shown in the skills file. */
export const skills = Object.freeze([
  {
    id: "frontend",
    key: "frontend",
    title: "Frontend architecture",
    icon: IconName.Code,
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
    key: "cloud",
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
    key: "ai_and_tooling",
    title: "AI and tooling",
    icon: IconName.Cpu,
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
    key: "performance_security",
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
