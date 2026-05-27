import { useRef, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useWarp } from "../context/WarpContext";
import { useMediaQuery } from "../hooks/useMediaQuery";
import "./TiltCard.css";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  glare?: boolean;
};

export function TiltCard({
  children,
  className = "",
  glare = true,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { intensity } = useWarp();
  const canTilt = useMediaQuery("(pointer: fine)");

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [12, -12]), {
    stiffness: 300,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), {
    stiffness: 300,
    damping: 24,
  });

  const glareX = useSpring(useTransform(mx, [-0.5, 0.5], [0, 100]), {
    stiffness: 200,
    damping: 30,
  });
  const glareY = useSpring(useTransform(my, [-0.5, 0.5], [0, 100]), {
    stiffness: 200,
    damping: 30,
  });

  const transform = useMotionTemplate`perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,45,106,0.25), transparent 55%)`;

  const onMove = (e: React.MouseEvent) => {
    if (!canTilt) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    const w = intensity / 100;
    mx.set(x * (1 + w));
    my.set(y * (1 + w));
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  if (!canTilt) {
    return <div className={`tilt-card ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={`tilt-card ${className}`}
      style={{ transform }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {glare && (
        <motion.div className="tilt-card__glare" style={{ background: glareBg }} />
      )}
      <div className="tilt-card__content">{children}</div>
    </motion.div>
  );
}
