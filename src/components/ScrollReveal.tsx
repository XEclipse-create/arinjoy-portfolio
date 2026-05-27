import { motion, useInView, type UseInViewOptions } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { LAYOUT } from "../lib/breakpoints";
import { useMediaQuery } from "../hooks/useMediaQuery";
import "./ScrollReveal.css";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: "div" | "section";
  delay?: number;
  y?: number;
  /** Viewport margin for intersection */
  margin?: UseInViewOptions["margin"] | string;
};

export function ScrollReveal({
  children,
  className = "",
  id,
  as = "div",
  delay = 0,
  y = 36,
  margin = "-10% 0px -6% 0px",
}: ScrollRevealProps) {
  const isTouchLayout = useMediaQuery(LAYOUT.belowLaptop);
  const sectionRef = useRef<HTMLElement>(null);
  const divRef = useRef<HTMLDivElement>(null);
  const inViewOpts = { once: true, margin: margin as UseInViewOptions["margin"] };
  const inViewSection = useInView(sectionRef, inViewOpts);
  const inViewDiv = useInView(divRef, inViewOpts);

  if (!isTouchLayout) {
    if (as === "section") {
      return (
        <section id={id} className={className}>
          {children}
        </section>
      );
    }
    return (
      <div id={id} className={className}>
        {children}
      </div>
    );
  }

  const motionClass = `scroll-reveal ${className}`.trim();
  const transition = {
    duration: 0.8,
    delay,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  if (as === "section") {
    return (
      <motion.section
        ref={sectionRef}
        id={id}
        className={motionClass}
        initial={{ opacity: 0, y }}
        animate={inViewSection ? { opacity: 1, y: 0 } : { opacity: 0, y }}
        transition={transition}
      >
        {children}
      </motion.section>
    );
  }

  return (
    <motion.div
      ref={divRef}
      id={id}
      className={motionClass}
      initial={{ opacity: 0, y }}
      animate={inViewDiv ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}

type ScrollRevealItemProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

/** Staggered child reveal (cards, list items) on mobile/tablet */
export function ScrollRevealItem({
  children,
  className = "",
  delay = 0,
  y = 28,
}: ScrollRevealItemProps) {
  const isTouchLayout = useMediaQuery(LAYOUT.belowLaptop);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px -4% 0px" });

  if (!isTouchLayout) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={`scroll-reveal__item ${className}`.trim()}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
