import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  experience,
  education,
  publications,
  resumeSkills,
} from "../data/resume";
import { certificates } from "../data/site";
import { site } from "../data/site";
import { ScrollReveal } from "./ScrollReveal";
import "./Experience.css";

export function Experience() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const [open, setOpen] = useState(0);

  return (
    <ScrollReveal as="section" id="experience" className="exp" delay={0.04}>
    <section ref={ref} className="exp__wrap">
      <div className="exp__inner">
        <header className="exp__head">
          <span className="label">04 — Experience</span>
          <h2 className="exp__title display">
            Career <em>timeline</em>
          </h2>
          <a
            href={site.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="exp__pdf mono link-hover"
            data-cursor="hover"
            data-cursor-label="PDF"
          >
            Download CV ↗
          </a>
        </header>

        <div className="exp__list">
          {experience.map((job, i) => (
            <motion.div
              key={`${job.company}-${job.period}`}
              className={`exp__item ${open === i ? "exp__item--open" : ""}`}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.06, duration: 0.6 }}
            >
              <button
                type="button"
                className="exp__trigger"
                onClick={() => setOpen(open === i ? -1 : i)}
                data-cursor="hover"
                aria-expanded={open === i}
              >
                <span className="exp__period mono">{job.period}</span>
                <span className="exp__role">{job.role}</span>
                <span className="exp__company">{job.company}</span>
                <span className="exp__toggle mono">{open === i ? "−" : "+"}</span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.ul
                    className="exp__highlights"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {job.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <div className="exp__secondary">
          <div className="exp__block">
            <h3 className="label">Education</h3>
            {education.map((e) => (
              <div key={e.school} className="exp__edu">
                <span className="exp__edu-degree">{e.degree}</span>
                <span className="mono exp__edu-meta">
                  {e.school} · {e.period}
                  {e.detail ? ` · ${e.detail}` : ""}
                </span>
              </div>
            ))}
          </div>
          <div className="exp__block">
            <h3 className="label">Skills</h3>
            <div className="exp__skills">
              {resumeSkills.map((s) => (
                <span key={s} className="mono">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="exp__block">
            <h3 className="label">Certificates</h3>
            <ul className="exp__certs">
              {certificates.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
          {publications.map((p) => (
            <div key={p.title} className="exp__block">
              <h3 className="label">Publication</h3>
              <p className="exp__pub-title">{p.title}</p>
              <p className="body">{p.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    </ScrollReveal>
  );
}
