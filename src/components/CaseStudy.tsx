import type { Project } from "../data/projects";
import { Sheet } from "./Sheet";
import { WorkVisual } from "./WorkVisual";
import "./CaseStudy.css";

type CaseStudyProps = {
  project: Project | null;
  onClose: () => void;
  onNext: () => void;
  nextTitle: string;
};

export function CaseStudy({ project, onClose, onNext, nextTitle }: CaseStudyProps) {
  return (
    <Sheet
      open={project !== null}
      onClose={onClose}
      label={project ? `Case study: ${project.title}` : "Case study"}
      contentKey={project?.id}
    >
      {project && (
        <article className="case">
          <div className="case__meta mono">
            <span>
              {project.id} · {project.category}
            </span>
            <span>{project.company}</span>
          </div>
          <h2 className="case__title display">{project.title}</h2>

          <div className="case__visual" style={{ background: project.color }}>
            <WorkVisual kind={project.visual} />
            <div className="case__impact">
              <span className="case__impact-value display">{project.impact.value}</span>
              <span className="case__impact-label mono">{project.impact.label}</span>
            </div>
          </div>

          <section className="case__section">
            <h3 className="label">Context</h3>
            <p className="case__lead">{project.caseStudy.context}</p>
          </section>

          <section className="case__section">
            <h3 className="label">What I did</h3>
            <ul className="case__list">
              {project.caseStudy.did.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </section>

          <section className="case__section">
            <h3 className="label">Key calls</h3>
            <ul className="case__list case__list--calls">
              {project.caseStudy.calls.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </section>

          <section className="case__section case__section--outcome">
            <h3 className="label">Outcome</h3>
            <p className="case__lead">{project.caseStudy.outcome}</p>
          </section>

          <ul className="case__tags">
            {project.tags.map((t) => (
              <li key={t} className="mono">
                {t}
              </li>
            ))}
          </ul>

          <footer className="case__footer">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="case__platform mono"
                data-cursor="hover"
              >
                See it on the HERE platform ↗
                <span className="case__note">Needs a HERE account</span>
              </a>
            )}
            <button
              type="button"
              className="case__next mono"
              onClick={onNext}
              data-cursor="hover"
            >
              Next: {nextTitle} →
            </button>
          </footer>
        </article>
      )}
    </Sheet>
  );
}
