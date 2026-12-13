export type WorkVisualKind =
  | "assistant"
  | "evaluation"
  | "toolkit"
  | "federation"
  | "solutions"
  | "reliability"
  | "imagine";

/** A stream of work shipped at a company, shown as a card in "Selected work". */
export type Project = {
  id: string;
  title: string;
  category: string;
  company: string;
  description: string;
  /** Headline result shown on the card's visual. */
  impact: { value: string; label: string };
  tags: string[];
  color: string;
  /** Illustration drawn on the card. */
  visual: WorkVisualKind;
  /** Where the work lives on the HERE platform (sign-in required). */
  url?: string;
  /** Long form shown when the card is opened. */
  caseStudy: CaseStudy;
};

export type CaseStudy = {
  context: string;
  did: string[];
  calls: string[];
  outcome: string;
};

export const projects: Project[] = [
  {
    id: "01",
    title: "HERE Developer Assistant",
    category: "LLM · Platform",
    company: "HERE Technologies",
    description:
      "Platform-wide LLM code assistant that answers HERE-specific questions and generates runnable Maps API/SDK code with live map previews. Built it, now own it, and moved it to HTTP streaming.",
    impact: { value: "Revenue ↑", label: "platform revenue collection" },
    tags: ["LangChain", "Langfuse", "AWS Bedrock", "Angular"],
    color: "#0f1419",
    visual: "assistant",
    url: "https://platform.here.com/portal/assist",
    caseStudy: {
      context:
        "Developers on the HERE platform need answers about HERE's own APIs and SDKs, and code that actually runs against them, which a general-purpose LLM can't give.",
      did: [
        "Built a platform-wide LLM code assistant that answers company-specific questions and generates runnable HERE Maps API/SDK code with live map previews.",
        "Used LangChain and Langfuse on AWS Bedrock, with the chat built in Angular inside the portal.",
        "Kept it current as models and APIs moved: migrated Bedrock models (Sonnet, Haiku) and refreshed the prompt example dataset to Maps API for JavaScript v3.2.",
      ],
      calls: [
        "Moved the transport from WebSocket to HTTP streaming and authentication to bearer tokens, removing redundancy and improving reliability.",
        "Added frontend client-error logging and Catchpoint synthetic checks, so connection failures surface instead of failing silently.",
      ],
      outcome:
        "I built it and now own it end to end. It contributed to increased revenue collection on the platform, and model upgrades shipped without regressing evaluation scores.",
    },
  },
  {
    id: "02",
    title: "Answer-Quality Evaluation",
    category: "LLM Ops",
    company: "HERE Technologies",
    description:
      "LLM-as-a-Judge pipeline running unattended as a scheduled bot, with Langfuse traces and a Splunk dashboard, replacing manual spot-checks of the assistant's answers.",
    impact: { value: "Every release", label: "quality scored automatically" },
    tags: ["LLM-as-a-Judge", "Langfuse", "Splunk"],
    color: "#0a1218",
    visual: "evaluation",
    url: "https://platform.here.com/portal/assist",
    caseStudy: {
      context:
        "The assistant's answer quality was checked by manual spot-checks, which don't scale and can't be compared from one release to the next.",
      did: [
        "Built an LLM-as-a-Judge pipeline that scores the assistant's answers.",
        "Runs unattended as a scheduled bot.",
        "Recorded every run as a Langfuse execution trace and charted the results on a Splunk dashboard.",
      ],
      calls: [
        "Judge answers with an LLM instead of by hand, so every release gets the same check.",
        "Make the score a tracked metric rather than a one-off report.",
      ],
      outcome:
        "Answer quality became a metric tracked every release, which is what let model and dataset migrations ship without regressing evaluation scores.",
    },
  },
  {
    id: "03",
    title: "AI Engineering Toolkit",
    category: "Agentic AI",
    company: "HERE Technologies",
    description:
      "MCP servers, Kiro/Copilot instruction files and reusable agent skills for the portal's frontend repos, plus agentic workflows that onboard new applications onto the portal.",
    impact: { value: "3 MCP servers", label: "Jira · Design System · GitLab" },
    tags: ["MCP", "Agent Skills", "Kiro", "Copilot"],
    color: "#12101a",
    visual: "toolkit",
    url: "https://platform.here.com/portal",
    caseStudy: {
      context:
        "The portal's frontend teams needed AI coding tools that understood their own tickets, design system and repositories, and new applications took manual effort to onboard onto the portal.",
      did: [
        "Led the AI engineering setup for the portal's frontend repositories: MCP servers for Jira, HERE Design System and GitLab.",
        "Wrote Kiro and Copilot instruction files and reusable agent skills.",
        "Automated onboarding of new applications with agentic AI workflows covering project setup, Module Federation core components, top navigation integration and page templates.",
      ],
      calls: [
        "Consolidated everything into MCP tools and documented it for other teams to adopt, instead of a per-repo setup.",
        "Turned onboarding into agentic workflows rather than manual steps.",
      ],
      outcome:
        "Increased coding efficiency and AI throughput for the teams using it, and cut the manual overhead of onboarding, increasing team velocity.",
    },
  },
  {
    id: "04",
    title: "Federated Portal Platform",
    category: "Architecture",
    company: "HERE Technologies",
    description:
      "Nx monorepo shipping shared navigation, account, launcher, support, footer and sign-up components as Module Federation remotes, removing per-repo duplicates.",
    impact: { value: "+10%", label: "portal revenue · 5 apps" },
    tags: ["Nx", "Module Federation", "Angular"],
    color: "#0d1512",
    visual: "federation",
    url: "https://platform.here.com/management/projects",
    caseStudy: {
      context:
        "Five portal applications each maintained their own copies of the same navigation, account, support and sign-up code.",
      did: [
        "Implemented a mono-repo architecture using Nx and Module Federation.",
        "Shipped shared top navigation, account, launcher, support, footer, error, project management and sign-up components as federated remotes consumed by five portal applications.",
        "Rolled out the left-side navigation redesign across applications alongside HERE Design System upgrades.",
      ],
      calls: [
        "Share components at runtime as Module Federation remotes instead of copying them into each repository.",
        "Fix cross-application layout, animation and icon inconsistencies once, in the shared component.",
      ],
      outcome:
        "Removed the duplicated code maintained per repository and improved portal revenue by 10%.",
    },
  },
  {
    id: "05",
    title: "Solutions for Automotive",
    category: "Product",
    company: "HERE Technologies",
    description:
      "Solutions list and detail pages for automotive and enterprise customers, with live metric cards from the Automotive Web API and licence, rate-plan and subscription linking.",
    impact: { value: "Live data", label: "Automotive Web API · SMAC API" },
    tags: ["Module Federation", "SMAC API", "Cypress"],
    color: "#151210",
    visual: "solutions",
    url: "https://platform.here.com/solutions",
    caseStudy: {
      context:
        "Automotive and enterprise customers needed a Solutions experience in the portal showing their solutions, live metrics and subscriptions.",
      did: [
        "Built the solutions list and detail pages.",
        "Delivered live metric cards from the Automotive Web API as a federated module.",
        "Added licence, rate-plan and subscription linking, covered by Cypress end-to-end tests.",
      ],
      calls: [
        "Ship the metric cards as a federated module.",
        "Move from mocked data to the SMAC API.",
      ],
      outcome:
        "A Solutions experience running on live data for automotive and enterprise customers, with end-to-end test coverage.",
    },
  },
  {
    id: "06",
    title: "Portal Reliability",
    category: "Release Engineering",
    company: "HERE Technologies",
    description:
      "Weekly releases, build and log rotations, automated feature-flag cleanup, CVE fixes and Cypress stabilisation for a faster, more reliable GitLab pipeline.",
    impact: { value: "< 5 min", label: "Catchpoint alerting" },
    tags: ["Catchpoint", "GitLab CI", "Cypress"],
    color: "#101418",
    visual: "reliability",
    url: "https://platform.here.com/portal",
    caseStudy: {
      context:
        "The portal ships weekly across many applications, so pipelines, monitoring and dependencies have to stay healthy release after release.",
      did: [
        "Ran weekly releases and build and log checking rotations.",
        "Automated feature-flag cleanup and fixed dependency CVEs.",
        "Stabilised the Cypress suites.",
      ],
      calls: [
        "Tuned Catchpoint to alert within five minutes.",
        "Automated flag cleanup instead of removing flags by hand.",
      ],
      outcome:
        "Improved GitLab pipeline reliability and CI runtime, with alerts arriving within five minutes.",
    },
  },
  {
    id: "07",
    title: "HERE Imagine 2026 Demo",
    category: "Showcase",
    company: "HERE Technologies",
    description:
      "Demo application for the HERE Imagine 2026 stage presentation, integrating the Traffic Analytics API, a subscription dashboard and a reusable thumb-rating component.",
    impact: { value: "On stage", label: "HERE Imagine 2026" },
    tags: ["Traffic Analytics API", "Angular"],
    color: "#14101a",
    visual: "imagine",
    caseStudy: {
      context:
        "HERE needed a live demo application for its Imagine 2026 stage presentation.",
      did: [
        "Built the demo application used on stage.",
        "Integrated the Traffic Analytics API and a subscription dashboard.",
        "Built a reusable thumb-rating component.",
      ],
      calls: ["Build the thumb-rating as a reusable component rather than a one-off for the demo."],
      outcome: "Used for the stage presentation at HERE Imagine 2026.",
    },
  },
];

export const skills = [
  "Agentic AI & MCP",
  "LLM Engineering",
  "Angular & TypeScript",
  "React & Next.js",
  "Nx & Module Federation",
  "Node.js",
  "Cypress & CI",
  "Observability",
];

/** Labels for constellation lab — skills + project tags + extras */
export const constellationNodes = [
  ...new Set([
    ...skills,
    ...projects.flatMap((p) => p.tags),
    "HERE Design System",
    "HTTP Streaming",
    "OAuth 2.0",
    "Node.js",
    "Next.js",
  ]),
];
