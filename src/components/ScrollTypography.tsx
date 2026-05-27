import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

type ScrollSplitProps = {
  text: string;
  className?: string;
  as?: "h1" | "h2";
  italicWords?: string[];
};

export function ScrollSplitHeadline({
  text,
  className = "",
  as: Tag = "h1",
  italicWords = [],
}: ScrollSplitProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  const words = text.split(" ");

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="split-text">
        {words.map((word, wi) => {
          const isItalic = italicWords.includes(word.replace(/[^a-z]/gi, ""));
          return (
            <span
              key={wi}
              className={`split-text__word ${isItalic ? "split-text__word--italic" : ""}`}
            >
              {word.split("").map((char, ci) => (
                <motion.span
                  key={ci}
                  className="split-text__char"
                  initial={{ y: "120%", rotateX: 40, opacity: 0 }}
                  animate={
                    inView
                      ? { y: 0, rotateX: 0, opacity: 1 }
                      : { y: "120%", rotateX: 40, opacity: 0 }
                  }
                  transition={{
                    duration: 0.85,
                    delay: wi * 0.07 + ci * 0.025,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {char}
                </motion.span>
              ))}
              {wi < words.length - 1 && (
                <motion.span
                  className="split-text__char split-text__space"
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: wi * 0.07, duration: 0.3 }}
                >
                  &nbsp;
                </motion.span>
              )}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}

type ScrollLineProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function ScrollLineReveal({
  children,
  className = "",
  delay = 0,
}: ScrollLineProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <p ref={ref} className={className}>
      <motion.span
        className="scroll-line-reveal"
        initial={{ y: "100%" }}
        animate={inView ? { y: 0 } : { y: "100%" }}
        transition={{
          duration: 0.9,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {children}
      </motion.span>
    </p>
  );
}

type ScrollSectionTitleProps = {
  children: React.ReactNode;
  className?: string;
};

export function ScrollSectionTitle({
  children,
  className = "",
}: ScrollSectionTitleProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.3"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [80, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.4, 1]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);

  return (
    <motion.h2
      ref={ref}
      className={className}
      style={{ y, opacity, scale }}
    >
      {children}
    </motion.h2>
  );
}
