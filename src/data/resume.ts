export type Experience = {
  company: string;
  role: string;
  period: string;
  highlights: string[];
};

export type Education = {
  school: string;
  degree: string;
  period: string;
  detail?: string;
};

export type Publication = {
  title: string;
  period: string;
  description: string;
};

export const experience: Experience[] = [
  {
    company: "HERE Technologies",
    role: "Software Development Engineer II",
    period: "Jul 2024 — Present",
    highlights: [
      "Own HERE Developer Assistant: automated answer-quality evaluation with an LLM-as-a-Judge bot, Langfuse traces and a Splunk dashboard, tracked every release.",
      "Migrated the assistant from WebSocket to HTTP streaming with bearer-token auth, and moved it to newer Bedrock models without regressing evaluation scores.",
      "Automated onboarding of new portal applications with agentic AI workflows: project setup, federated core components, navigation and page templates.",
      "Delivered the Solutions experience for automotive and enterprise customers with live Automotive Web API metrics and SMAC API subscription linking.",
      "Built usage-alert configuration and activity features, contributing to higher account upgrade rates.",
      "Migrated legacy olp-admin to Angular inside olp-access and rolled out the left-navigation redesign across applications.",
      "Run weekly releases and reliability work: Catchpoint alerting within five minutes, feature-flag cleanup, CVE fixes and Cypress stabilisation.",
      "Built the HERE Imagine 2026 stage demo with the Traffic Analytics API and a subscription dashboard.",
    ],
  },
  {
    company: "HERE Technologies",
    role: "Software Development Engineer I",
    period: "Jul 2023 — Jun 2024",
    highlights: [
      "Built HERE Developer Assistant, a platform-wide LLM code assistant (LangChain, Langfuse, Angular, AWS Bedrock) that generates runnable Maps API/SDK code with live map previews.",
      "Led the AI engineering setup for the portal's frontend repos: MCP servers for Jira, HERE Design System and GitLab, Kiro/Copilot instruction files and reusable agent skills.",
      "Implemented an Nx monorepo with Module Federation: shared navigation, account, launcher, support and sign-up remotes used by five portal apps, improving portal revenue by 10%.",
    ],
  },
  {
    company: "HERE Technologies",
    role: "Software Developer Intern",
    period: "Jul 2022 — Jun 2023",
    highlights: [
      "Migrated legacy AngularJS codebases to modern Angular for two projects.",
      "Owned the SDK/CLI product pages, improving discoverability for new customers.",
      "Contributed frontend and platform features under senior engineers.",
    ],
  },
  {
    company: "Bitpastel",
    role: "Front End Developer Intern",
    period: "Dec 2021 — Apr 2022",
    highlights: [
      "Built React notification and support components for a custom development service.",
      "Implemented a Node.js events module linking orders to site contacts and emailing details.",
      "Built a proof-of-concept logger proxy routing user errors to Splunk.",
    ],
  },
  {
    company: "Being Digital",
    role: "Software Engineer Intern",
    period: "Jun 2021 — Nov 2021",
    highlights: [
      "Designed the brand website frontend, contributing to 15% customer base growth.",
      "Built navigation, search, tabs and widgets; a new test framework made testing 50% more efficient.",
    ],
  },
];

export const education: Education[] = [
  {
    school: "Bennett University",
    degree: "B.Tech Computer Science & Engineering",
    period: "2019 — 2023",
    detail: "GPA 8.9",
  },
  {
    school: "Birla High School",
    degree: "High School (Class 12)",
    period: "2019",
    detail: "89%",
  },
];

export const publications: Publication[] = [
  {
    title: "Diabetic Retinopathy — Research Paper",
    period: "Aug 2021 — Dec 2021",
    description:
      "OpenCV preprocessing, Gamma correction & Shearlet transforms; ResNet-50 with TensorFlow — 83% edema detection accuracy.",
  },
];

export const resumeSkills = [
  "TypeScript",
  "Angular",
  "React",
  "Next.js",
  "Node.js",
  "Nx",
  "Module Federation",
  "LangChain",
  "Langfuse",
  "AWS Bedrock",
  "MCP",
  "Agentic AI",
  "Cypress",
  "Splunk",
  "Catchpoint",
  "GitLab CI",
];
