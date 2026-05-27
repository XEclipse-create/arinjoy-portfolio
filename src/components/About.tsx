import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { site } from "../data/site";
import { LAYOUT } from "../lib/breakpoints";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { Portrait } from "./Portrait";
import { ScrambleText } from "./ScrambleText";
import { DragSkills } from "./DragSkills";
import "./About.css";

export function About() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useMediaQuery(LAYOUT.belowLaptop);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const rotate = useTransform(scrollYProgress, [0, 1], [-3, 3]);

  return (
    <section ref={ref} className="about" id="about">
      <motion.div
        className="about__grid"
        style={reduceMotion ? undefined : { rotate }}
      >
        <motion.div
          className="about__visual"
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <Portrait variant="about" />
        </motion.div>

        <motion.div
          className="about__copy"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="label">02 — About</span>
          <blockquote className="about__quote display">
            “<ScrambleText text={site.quote} trigger="hover" />”
          </blockquote>
          <p className="body">{site.summary}</p>
          <div className="about__stats">
            <div data-cursor="hover">
              <span className="about__stat-num display">5.5+</span>
              <span className="mono about__stat-label">Years</span>
            </div>
            <div data-cursor="hover">
              <span className="about__stat-num display">HERE</span>
              <span className="mono about__stat-label">SDE II</span>
            </div>
            <div data-cursor="hover">
              <span className="about__stat-num display">AI</span>
              <span className="mono about__stat-label">Focus</span>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <DragSkills />
    </section>
  );
}
