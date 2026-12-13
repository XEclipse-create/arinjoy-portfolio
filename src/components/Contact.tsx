import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { site } from "../data/site";
import { LAYOUT } from "../lib/breakpoints";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { ScrambleText } from "./ScrambleText";
import { ScrollReveal } from "./ScrollReveal";
import { openHiringSnapshot } from "../lib/hiring";
import "./Contact.css";

export function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const isTouchLayout = useMediaQuery(LAYOUT.belowLaptop);
  const inView = useInView(ref, { once: true, margin: "-20%" });
  const [warpEmail, setWarpEmail] = useState(false);

  const inner = (
    <>
        <span className="label">05 — Contact</span>
        <h2 className="contact__title display">
          <ScrambleText text="Hiring for frontend, fullstack or AI platform roles?" trigger="hover" />
        </h2>

        <a
          href={`mailto:${site.email}`}
          className={`contact__email ${warpEmail ? "contact__email--warp" : ""}`}
          onMouseEnter={() => setWarpEmail(true)}
          onMouseLeave={() => setWarpEmail(false)}
          data-cursor="hover"
          data-cursor-label="Email"
        >
          <span className="contact__email-base">{site.email}</span>
          <span className="contact__email-r" aria-hidden>
            {site.email}
          </span>
          <span className="contact__email-b" aria-hidden>
            {site.email}
          </span>
        </a>

        <div className="contact__links">
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mono link-hover"
            data-cursor="hover"
          >
            LinkedIn ↗
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mono link-hover"
            data-cursor="hover"
          >
            GitHub ↗
          </a>
          <a href={site.resumePdf} target="_blank" rel="noopener noreferrer" className="mono link-hover" data-cursor="hover">
            CV ↓
          </a>
          <button
            type="button"
            className="mono link-hover contact__hire"
            onClick={openHiringSnapshot}
            data-cursor="hover"
          >
            Hiring snapshot →
          </button>
          <a
            href={`tel:${site.phone.replace(/\s/g, "")}`}
            className="mono link-hover"
            data-cursor="hover"
          >
            {site.phone}
          </a>
        </div>
    </>
  );

  return (
    <ScrollReveal as="section" id="contact" className="contact" y={44}>
      {isTouchLayout ? (
        <div className="contact__inner">{inner}</div>
      ) : (
        <motion.div
          ref={ref}
          className="contact__inner"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          {inner}
        </motion.div>
      )}
    </ScrollReveal>
  );
}
