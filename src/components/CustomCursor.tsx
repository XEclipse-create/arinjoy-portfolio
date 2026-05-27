import { motion, useMotionTemplate, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useWarp } from "../context/WarpContext";
import "./CustomCursor.css";

export function CustomCursor() {
  const [active, setActive] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState("");
  const [mounted, setMounted] = useState(false);
  const { intensity } = useWarp();

  const spring = { stiffness: 400, damping: 28, mass: 0.4 };
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  const transform = useMotionTemplate`translate3d(calc(${x}px - 50%), calc(${y}px - 50%), 0)`;

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const noHover = window.matchMedia("(hover: none)").matches;

    if (!finePointer || noHover) {
      setActive(false);
      return;
    }

    setActive(true);

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest(
        "[data-cursor='hover'], a, button, [data-cursor-label]"
      );
      if (target) {
        setHovering(true);
        setLabel(target.getAttribute("data-cursor-label") ?? "");
      } else {
        setHovering(false);
        setLabel("");
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
    };
  }, [x, y]);

  useEffect(() => {
    document.body.classList.toggle("has-custom-cursor", active);
    return () => document.body.classList.remove("has-custom-cursor");
  }, [active]);

  if (!active || !mounted) return null;

  const high = intensity > 55;

  return createPortal(
    <motion.div
      className={`cursor ${hovering ? "cursor--hover" : ""} ${high ? "cursor--warp" : ""}`}
      style={{ transform }}
      aria-hidden
    >
      <span className="cursor__cross-h" />
      <span className="cursor__cross-v" />
      <span className="cursor__dot" />
      <span className="cursor__ring" />
      {label && <span className="cursor__label">{label}</span>}
    </motion.div>,
    document.body
  );
}
