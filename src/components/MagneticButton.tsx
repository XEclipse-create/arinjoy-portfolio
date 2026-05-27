import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, type ReactNode, type MouseEvent } from "react";
import { useSound } from "../context/SoundContext";
import "./MagneticButton.css";

type MagneticButtonProps = {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  strength?: number;
  "data-cursor-label"?: string;
};

export function MagneticButton({
  children,
  className = "",
  href,
  onClick,
  strength = 0.35,
  "data-cursor-label": cursorLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });
  const { playHover, playClick } = useSound();

  const handleMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * strength);
    y.set((e.clientY - cy) * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleClick = () => {
    playClick();
    onClick?.();
  };

  const shared = {
    ref,
    className: `magnetic ${className}`,
    "data-cursor": "hover" as const,
    "data-cursor-label": cursorLabel,
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    onMouseEnter: playHover,
    style: { x: springX, y: springY },
  };

  if (href) {
    return (
      <motion.a href={href} onClick={playClick} {...shared}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button type="button" onClick={handleClick} {...shared}>
      {children}
    </motion.button>
  );
}
