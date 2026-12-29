import { AiConnect } from "@tensorpass/aiconnect";
import { AiChatPopup, AiConnectProvider } from "@tensorpass/aiconnect-react";
import "@tensorpass/aiconnect-react/styles.css";
import { site } from "../data/site";
import "./PortfolioChat.css";

const client = new AiConnect({
  siteKey: import.meta.env.VITE_TENSORPASS_SITE_KEY,
  signInCallback: "/aiconnect-callback.html",
});

const SYSTEM = `You answer questions from recruiters and engineers about ${site.name} on his portfolio site.
Look facts up with the tools before you answer, and use only what they return. If they don't cover something, such as salary, notice period or visa status, say so and suggest emailing him.
Never invent or round up numbers, dates, employers or technologies. When asked about fit for a role, point to specific work and be candid about gaps.
Keep answers short: a few sentences or a short list.`;

const SUGGESTIONS = [
  "What has Arinjoy built with LLMs?",
  "Is he a fit for a senior React role?",
  "How can I contact him?",
];

const TOOL_LABELS = {
  get_profile: "Reading profile",
  list_projects: "Looking through selected work",
  get_case_study: "Reading a case study",
  get_background: "Checking experience",
};

const GUARDS = {
  scope: `${site.name}'s work, experience, skills and how to contact him`,
};

export default function PortfolioChat() {
  return (
    <AiConnectProvider client={client} locale="en">
      <AiChatPopup
        system={SYSTEM}
        mcp="/api/mcp"
        title="Ask about Arinjoy"
        intro="Ask about my projects, experience or skills. Answers come from this site."
        placeholder="Ask a question"
        launcherLabel="Ask AI about Arinjoy"
        suggestions={SUGGESTIONS}
        toolLabels={TOOL_LABELS}
        guards={GUARDS}
        footer={"Questions go to an AI provider, so leave out anything private. "}
        credit
      />
    </AiConnectProvider>
  );
}
