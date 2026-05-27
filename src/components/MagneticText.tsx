import { useRef } from "react";
import { motion, useSpring } from "framer-motion";
import "./MagneticText.css";

type MagneticTextProps = {
  text: string;
  className?: string;
};

export function MagneticText({ text, className = "" }: MagneticTextProps) {
  const ref = useRef<HTMLSpanElement>(null);

  return (
    <span ref={ref} className={`magnetic ${className}`} aria-label={text}>
      {text.split("").map((char, i) => (
        <MagneticChar key={`${char}-${i}`} char={char === " " ? "\u00a0" : char} />
      ))}
    </span>
  );
}

function MagneticChar({ char }: { char: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useSpring(0, { stiffness: 350, damping: 20 });
  const y = useSpring(0, { stiffness: 350, damping: 20 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    x.set((e.clientX - cx) * 0.35);
    y.set((e.clientY - cy) * 0.35);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      ref={ref}
      className="magnetic__char"
      style={{ x, y }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      data-cursor="hover"
    >
      {char}
    </motion.span>
  );
}
