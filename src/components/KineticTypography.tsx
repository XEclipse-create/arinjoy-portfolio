import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type KineticHeadlineProps = {
  text: string;
  className?: string;
  delay?: number;
};

export function KineticHeadline({
  text,
  className = "",
  delay = 0,
}: KineticHeadlineProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <h1 ref={ref} className={className} aria-label={text}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="kinetic-headline">
        {text.split("").map((char, i) => (
          <motion.span
            key={i}
            className="kinetic-headline__char"
            initial={{ y: "120%", rotateZ: -8, opacity: 0 }}
            animate={
              inView
                ? {
                    y: [0, -6, 0],
                    rotateZ: 0,
                    opacity: 1,
                  }
                : {}
            }
            transition={{
              y: {
                duration: 4,
                repeat: Infinity,
                delay: delay + i * 0.05,
                ease: "easeInOut",
              },
              rotateZ: { duration: 0.8, delay: delay + i * 0.03 },
              opacity: { duration: 0.6, delay: delay + i * 0.03 },
            }}
            style={{ display: "inline-block" }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </span>
    </h1>
  );
}

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

type ScrambleTextProps = {
  text: string;
  className?: string;
};

export function ScrambleText({ text, className = "" }: ScrambleTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const maxIter = 12;
    let iter = 0;

    const scramble = () => {
      setDisplay(
        text
          .split("")
          .map((char, i) => {
            if (char === " ") return " ";
            if (i < (iter / maxIter) * text.length) return text[i];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );
      iter++;
      if (iter < maxIter) {
        frame = window.setTimeout(scramble, 40);
      } else {
        setDisplay(text);
      }
    };
    scramble();
    return () => clearTimeout(frame);
  }, [inView, text]);

  return (
    <span ref={ref} className={`scramble-text ${className}`}>
      {display}
    </span>
  );
}

type KineticMarqueeProps = {
  items: string[];
  className?: string;
};

export function KineticMarquee({ items, className = "" }: KineticMarqueeProps) {
  const line = [...items, ...items].join(" · ");

  return (
    <div className={`kinetic-marquee ${className}`} aria-hidden>
      <div className="kinetic-marquee__track">
        <span>{line}</span>
        <span>{line}</span>
      </div>
    </div>
  );
}

type RotatingRoleProps = {
  roles: string[];
  className?: string;
};

export function RotatingRole({ roles, className = "" }: RotatingRoleProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % roles.length);
    }, 2800);
    return () => clearInterval(id);
  }, [roles.length]);

  return (
    <span className={`rotating-role ${className}`}>
      <motion.span
        key={index}
        initial={{ y: 20, opacity: 0, filter: "blur(4px)" }}
        animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
        exit={{ y: -20, opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        {roles[index]}
      </motion.span>
    </span>
  );
}
