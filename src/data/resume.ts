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
      "Built frontend for developer portals with Angular — SDK & documentation workflows at scale.",
      "Automated onboarding of major applications using Agentic AI on the platform portal.",
      "Developed usage alerts mapping app & subscription data, improving upgrade rates.",
      "Migrated code-assistant from WebSocket to HTTP streaming; added Cypress E2E mocks for GitLab pipelines.",
    ],
  },
  {
    company: "HERE Technologies",
    role: "Software Development Engineer I",
    period: "Jul 2023 — Jun 2024",
    highlights: [
      "Created platform-wide LLM code assistant (LangChain, Langfuse, Angular) for HERE Docs/SDK.",
      "Led MCP integration for JIRA, GitLab, and Design Systems into company repos.",
      "Implemented Nx monorepo + module federation — 10% portal revenue uplift.",
    ],
  },
  {
    company: "HERE Technologies",
    role: "Software Developer Intern",
    period: "Dec 2021 — Apr 2022",
    highlights: [
      "Migrated AngularJS codebases to modern Angular across two projects.",
      "Owned SDK/CLI product pages; built React notification & support components.",
      "POC logger proxy routing client errors to Splunk for incident response.",
    ],
  },
  {
    company: "Being Digital",
    role: "Software Engineer Intern",
    period: "Jul 2022 — Jun 2023",
    highlights: [
      "Designed brand website frontend — 15% customer base growth.",
      "Built navigation, search, tabs & widgets; test framework cut QA time 50%.",
    ],
  },
  {
    company: "Bitpastel",
    role: "Front End Developer Intern",
    period: "Jun 2021 — Nov 2021",
    highlights: [
      "Supported frontend and platform features under senior engineering guidance.",
      "Events module with Node.js linking orders to site contacts from registration flows.",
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
  "React",
  "Angular",
  "Next.js",
  "Node.js",
  "Agentic AI",
  "LLM Engineering",
  "LangChain",
  "Nx",
  "Cypress",
  "Azure",
  "AWS",
];
