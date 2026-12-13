import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { site } from "../data/site";
import { Portrait } from "./Portrait";
import { MagneticText } from "./MagneticText";
import { LAYOUT } from "../lib/breakpoints";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { ScrambleText } from "./ScrambleText";
import { openHiringSnapshot } from "../lib/hiring";
import "./Hero.css";

export function Hero() {
  const isCoarse = useMediaQuery("(pointer: coarse)");
  const isTouchLayout = useMediaQuery(LAYOUT.belowLaptop);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const y = useTransform(scrollYProgress, (v) => v * (isTouchLayout ? 48 : 180));
  const scale = useTransform(scrollYProgress, (v) => 1 - v * (isTouchLayout ? 0.04 : 0.08));

  const [first, ...rest] = site.name.split(" ");

  return (
    <section ref={ref} className="hero" id="top">
      <motion.div
        className="hero__grid"
        style={{ opacity, y, scale }}
      >
        <div className="hero__copy">
          <div className="hero__meta label">
            <ScrambleText text={site.role} trigger="hover" />
            <span>—</span>
            <span>{site.location}</span>
          </div>
          <button
            type="button"
            className="hero__open mono"
            onClick={openHiringSnapshot}
            data-cursor="hover"
          >
            <span className="hero__open-dot" aria-hidden />
            {site.openTo}
          </button>

          <h1 className="hero__title display">
            <span className="hero__line">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                className="hero__line-inner"
              >
                {isCoarse ? first : <MagneticText text={first} />}
              </motion.span>
            </span>
            <span className="hero__line hero__line--accent">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                className="hero__line-inner"
              >
                {isCoarse ? rest.join(" ") : <MagneticText text={rest.join(" ")} />}
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero__desc body"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.8 }}
          >
            {site.summary}
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <button
              type="button"
              className="hero__btn hero__btn--primary mono"
              onClick={openHiringSnapshot}
              data-cursor="hover"
              data-cursor-label="Go"
            >
              Hiring snapshot
            </button>
            <a
              href="#work"
              className="hero__btn hero__btn--ghost mono"
              data-cursor="hover"
            >
              View work
            </a>
            <a
              href="#playground"
              className="hero__btn hero__btn--ghost mono"
              data-cursor="hover"
            >
              Enter the lab
            </a>
          </motion.div>

          <div className="hero__footer">
            <a href="#work" className="hero__scroll mono" data-cursor="hover">
              <span>Scroll</span>
              <motion.span
                className="hero__scroll-line"
                animate={{ scaleY: [0.3, 1, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </a>
            <span className="hero__index mono">© {site.year}</span>
          </div>
        </div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <Portrait />
        </motion.div>
      </motion.div>
    </section>
  );
}
