import { createMcpHandler, McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
// ".js" because Vercel runs the compiled files; Vite and TypeScript resolve these to the ".ts" sources.
import { projects } from "../src/data/projects.js";
import {
  education,
  experience,
  publications,
  resumeSkills,
} from "../src/data/resume.js";
import { certificates, site } from "../src/data/site.js";

/**
 * Read-only MCP server over the same data the page renders, so the chat can't
 * drift from the site. The phone number is left out on purpose.
 */

const readOnly = { readOnlyHint: true, openWorldHint: false };

function json(value: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(value) }] };
}

function createServer() {
  const server = new McpServer({ name: "arinjoy-portfolio", version: "1.0.0" });

  server.registerTool(
    "get_profile",
    {
      title: "Profile and contact",
      description:
        "Arinjoy's current role, location, summary, the roles he is open to, and how to contact him.",
      annotations: readOnly,
    },
    () =>
      json({
        name: site.name,
        role: site.role,
        headline: site.headline,
        location: site.location,
        summary: site.summary,
        openTo: site.openTo,
        email: site.email,
        linkedin: site.linkedin,
        github: site.github,
      })
  );

  server.registerTool(
    "list_projects",
    {
      title: "Selected work",
      description:
        "Lists Arinjoy's selected work with id, title, description, impact and technologies. Use get_case_study for the detail of one.",
      annotations: readOnly,
    },
    () =>
      json(
        projects.map(
          ({ id, title, category, company, description, impact, tags }) => ({
            id,
            title,
            category,
            company,
            description,
            impact: `${impact.value} (${impact.label})`,
            technologies: tags,
          })
        )
      )
  );

  server.registerTool(
    "get_case_study",
    {
      title: "Case study",
      description:
        "The full case study of one project: context, what Arinjoy did, the decisions made and the outcome.",
      inputSchema: z.object({
        id: z.string().max(10).describe('Project id from list_projects, e.g. "01"'),
      }),
      annotations: readOnly,
    },
    ({ id }) => {
      const project = projects.find((p) => p.id === id);
      if (!project) {
        const ids = projects.map((p) => p.id).join(", ");
        return {
          content: [
            { type: "text", text: `No project has that id. Valid ids: ${ids}.` },
          ],
          isError: true,
        };
      }
      const { title, company, tags, caseStudy } = project;
      return json({
        id,
        title,
        company,
        technologies: tags,
        context: caseStudy.context,
        whatHeDid: caseStudy.did,
        decisions: caseStudy.calls,
        outcome: caseStudy.outcome,
      });
    }
  );

  server.registerTool(
    "get_background",
    {
      title: "Experience and education",
      description:
        "Arinjoy's jobs with dates and highlights, education, skills, certifications and research.",
      annotations: readOnly,
    },
    () =>
      json({
        experience,
        education,
        skills: resumeSkills,
        certificates,
        publications,
      })
  );

  return server;
}

const handler = createMcpHandler(createServer, { maxRequestBodySize: 64 * 1024 });

export function handleMcp(request: Request): Promise<Response> {
  return handler.fetch(request);
}
