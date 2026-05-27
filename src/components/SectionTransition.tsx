import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import "./SectionTransition.css";

type SectionTransitionProps = {
  id: string;
  children: ReactNode;
  className?: string;
};

export function SectionTransition({
  id,
  children,
  className = "",
}: SectionTransitionProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.35"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.45, 1], [0, 0.6, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
  const blur = useTransform(scrollYProgress, [0, 0.6], [10, 0]);
  const filter = useTransform(blur, (v) => `blur(${v}px)`);

  return (
    <motion.section
      ref={ref}
      id={id}
      className={`section-transition ${className}`}
      style={{ opacity, y, scale, filter }}
    >
      <div className="section-transition__inner">{children}</div>
    </motion.section>
  );
}
