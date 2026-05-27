export type Project = {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
  color: string;
  url?: string;
};

export const projects: Project[] = [
  {
    id: "01",
    title: "HERE Code Assistant",
    category: "AI · Platform",
    year: "2024",
    description:
      "LLM-powered assistant for HERE Docs & SDK — map generation, code answers, LangChain + Langfuse observability.",
    tags: ["Angular", "LLM", "LangChain", "Langfuse"],
    color: "#0f1419",
    url: "#",
  },
  {
    id: "02",
    title: "MCP Dev Integration",
    category: "Agentic AI",
    year: "2024",
    description:
      "MCP servers for JIRA, GitLab & Design Systems wired into Kiro/Copilot instruction files across repos.",
    tags: ["MCP", "GitLab", "JIRA", "AI"],
    color: "#0a1218",
    url: "#",
  },
  {
    id: "03",
    title: "Portal Monorepo",
    category: "Architecture",
    year: "2024",
    description:
      "Nx + module federation architecture streamlining product onboarding into the developer portal.",
    tags: ["Nx", "Module Federation", "Angular"],
    color: "#12101a",
    url: "#",
  },
  {
    id: "04",
    title: "Agentic Onboarding",
    category: "Automation",
    year: "2025",
    description:
      "Agentic AI flows automating multi-app onboarding into the platform portal for product teams.",
    tags: ["Agentic AI", "Node.js", "Automation"],
    color: "#0d1512",
    url: "#",
  },
  {
    id: "05",
    title: "Angular Migration",
    category: "Modernization",
    year: "2022",
    description:
      "Legacy AngularJS → Angular migration across two HERE projects for performance and maintainability.",
    tags: ["Angular", "Migration", "TypeScript"],
    color: "#151210",
    url: "#",
  },
];

export const skills = [
  "Agentic AI",
  "LLM Engineering",
  "React & Next.js",
  "Angular & TypeScript",
  "Nx Monorepos",
  "Node.js APIs",
  "Cypress & CI",
  "Azure & AWS",
];

/** Labels for constellation lab — skills + project tags + extras */
export const constellationNodes = [
  ...new Set([
    ...skills,
    ...projects.flatMap((p) => p.tags),
    "Design Systems",
    "RAG Pipelines",
    "Langfuse",
    "Python",
    "Docker",
    "GraphQL",
    "WebSockets",
  ]),
];
