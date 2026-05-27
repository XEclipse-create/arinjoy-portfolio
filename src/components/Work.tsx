import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { projects } from "../data/projects";
import { TiltCard } from "./TiltCard";
import { ScrambleText } from "./ScrambleText";
import { LAYOUT } from "../lib/breakpoints";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { ScrollReveal, ScrollRevealItem } from "./ScrollReveal";
import "./Work.css";

function ProjectCard({ p, i }: { p: (typeof projects)[0]; i: number }) {
  return (
    <TiltCard className="work-card-wrap">
      <article className="work-card">
        <div className="work-card__visual" style={{ background: p.color }}>
          <span className="work-card__index mono">{p.id}</span>
          <div className="work-card__noise" aria-hidden />
        </div>
        <div className="work-card__body">
          <div className="work-card__meta mono">
            <span>{p.category}</span>
            <span>{p.year}</span>
          </div>
          <h3 className="work-card__name">{p.title}</h3>
          <p className="work-card__desc">{p.description}</p>
          <ul className="work-card__tags">
            {p.tags.map((t) => (
              <li key={t} className="mono">
                {t}
              </li>
            ))}
          </ul>
        </div>
        <motion.span
          className="work-card__line"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05, duration: 0.8 }}
        />
      </article>
    </TiltCard>
  );
}

export function Work() {
  const sectionRef = useRef<HTMLElement>(null);
  const isMobile = useMediaQuery(LAYOUT.belowLaptop);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-72%"]);
  const skew = useTransform(scrollYProgress, [0, 0.5, 1], [0, 2, -1]);

  if (isMobile) {
    return (
      <ScrollReveal as="section" id="work" className="work-section work-section--mobile">
        <header className="work-section__head work-section__head--static">
          <span className="label">01 — Selected work</span>
          <h2 className="work-section__title display">
            <ScrambleText text="Building intelligent platforms" trigger="hover" />
          </h2>
        </header>
        <div className="work-track work-track--stack">
          {projects.map((p, i) => (
            <ScrollRevealItem key={p.id} delay={i * 0.08}>
              <ProjectCard p={p} i={i} />
            </ScrollRevealItem>
          ))}
        </div>
      </ScrollReveal>
    );
  }

  return (
    <section ref={sectionRef} className="work-section" id="work">
      <div className="work-section__sticky">
        <header className="work-section__head">
          <span className="label">01 — Selected work</span>
          <h2 className="work-section__title display">
            <ScrambleText text="Building intelligent platforms" trigger="hover" />
          </h2>
        </header>

        <motion.div className="work-section__viewport" style={{ skewY: skew }}>
          <motion.div className="work-track" style={{ x }}>
            {projects.map((p, i) => (
              <ProjectCard key={p.id} p={p} i={i} />
            ))}
          </motion.div>
        </motion.div>

        <div className="work-section__progress">
          <motion.div
            className="work-section__progress-bar"
            style={{ scaleX: scrollYProgress }}
          />
        </div>
      </div>
    </section>
  );
}
