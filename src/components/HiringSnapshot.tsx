import { useEffect, useState } from "react";
import { site, certificates } from "../data/site";
import { education, resumeSkills } from "../data/resume";
import { projects } from "../data/projects";
import { copyText, HIRE_HASH, openCaseStudy } from "../lib/hiring";
import { Sheet } from "./Sheet";
import "./HiringSnapshot.css";

/** Work cards to lead with, in order. */
const PROOF_IDS = ["04", "01", "02", "03"];

type HiringSnapshotProps = {
  open: boolean;
  onClose: () => void;
};

export function HiringSnapshot({ open, onClose }: HiringSnapshotProps) {
  const [copied, setCopied] = useState<"email" | "link" | null>(null);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(null), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);

  const proof = PROOF_IDS.map((id) => projects.find((p) => p.id === id)).filter(
    (p) => p !== undefined
  );
  const degree = education[0];
  const shareLink = `${window.location.origin}/${HIRE_HASH}`;

  const copy = async (what: "email" | "link") => {
    const ok = await copyText(what === "email" ? site.email : shareLink);
    if (ok) setCopied(what);
  };

  const readCase = (id: string) => {
    onClose();
    window.setTimeout(() => openCaseStudy(id), 300);
  };

  return (
    <Sheet open={open} onClose={onClose} label="Hiring snapshot">
      <div className="snap">
        <span className="label">Hiring snapshot</span>
        <h2 className="snap__name display">{site.name}</h2>
        <p className="snap__headline">{site.headline}</p>
        <p className="snap__open mono">
          <span className="snap__dot" aria-hidden />
          {site.openTo}
        </p>

        <dl className="snap__facts">
          <div>
            <dt className="mono">Experience</dt>
            <dd>5.5 years, internships included</dd>
          </div>
          <div>
            <dt className="mono">Now</dt>
            <dd>SDE II, HERE Technologies (since Jul 2024)</dd>
          </div>
          <div>
            <dt className="mono">Based in</dt>
            <dd>{site.location}</dd>
          </div>
          <div>
            <dt className="mono">Education</dt>
            <dd>
              {degree.degree}, {degree.school}
              {degree.detail ? ` · ${degree.detail}` : ""}
            </dd>
          </div>
        </dl>

        <section className="snap__section">
          <h3 className="label">Results</h3>
          <ul className="snap__proof">
            {proof.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  className="snap__proof-row"
                  onClick={() => readCase(p.id)}
                  data-cursor="hover"
                >
                  <span className="snap__proof-value display">{p.impact.value}</span>
                  <span className="snap__proof-text">
                    <span className="snap__proof-title">{p.title}</span>
                    <span className="snap__proof-label mono">{p.impact.label}</span>
                  </span>
                  <span className="snap__proof-go mono" aria-hidden>
                    Read →
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="snap__section">
          <h3 className="label">Core stack</h3>
          <ul className="snap__stack">
            {resumeSkills.map((s) => (
              <li key={s} className="mono">
                {s}
              </li>
            ))}
          </ul>
          <p className="snap__certs mono">{certificates.join(" · ")}</p>
        </section>

        <div className="snap__actions">
          <a
            href={site.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="snap__btn snap__btn--primary mono"
            data-cursor="hover"
          >
            Download CV ↓
          </a>
          <button
            type="button"
            className="snap__btn mono"
            onClick={() => copy("email")}
            data-cursor="hover"
          >
            {copied === "email" ? "Email copied ✓" : "Copy email"}
          </button>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="snap__btn mono"
            data-cursor="hover"
          >
            LinkedIn ↗
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="snap__btn mono"
            data-cursor="hover"
          >
            GitHub ↗
          </a>
        </div>

        <p className="snap__share mono">
          <span>Direct link to this summary:</span>
          <button
            type="button"
            className="snap__share-btn"
            onClick={() => copy("link")}
            data-cursor="hover"
          >
            {copied === "link" ? "Copied ✓" : shareLink.replace(/^https?:\/\//, "")}
          </button>
        </p>
        <span className="sr-only" aria-live="polite">
          {copied ? `${copied === "email" ? "Email" : "Link"} copied` : ""}
        </span>
      </div>
    </Sheet>
  );
}
