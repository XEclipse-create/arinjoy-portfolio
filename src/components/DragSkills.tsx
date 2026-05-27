import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { skills } from "../data/projects";
import { LAYOUT } from "../lib/breakpoints";
import { useMediaQuery } from "../hooks/useMediaQuery";
import "./DragSkills.css";

type Bubble = {
  id: string;
  label: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
};

const COLORS = ["#ff2d6a", "#00f0ff", "#b8ff00", "#a855f7"];

export function DragSkills() {
  const isMobile = useMediaQuery(LAYOUT.phone);
  const bounds = useRef<HTMLDivElement>(null);
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const dragId = useRef<string | null>(null);
  const offset = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (isMobile) return;
    const el = bounds.current;
    if (!el) return;
    const w = el.clientWidth;
    setBubbles(
      skills.map((label, i) => ({
        id: label,
        label,
        x: 40 + (i % 4) * (w / 4.5),
        y: 40 + Math.floor(i / 4) * 56,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
      }))
    );
  }, [isMobile]);

  useEffect(() => {
    if (isMobile || !bubbles.length) return;
    const id = setInterval(() => {
      setBubbles((prev) => {
        const box = bounds.current?.getBoundingClientRect();
        if (!box) return prev;
        const w = box.width;
        const h = box.height;
        return prev.map((b) => {
          if (dragId.current === b.id) return b;
          let { x, y, vx, vy } = b;
          x += vx;
          y += vy;
          if (x < 20 || x > w - 100) vx *= -1;
          if (y < 20 || y > h - 44) vy *= -1;
          return { ...b, x, y, vx, vy };
        });
      });
    }, 32);
    return () => clearInterval(id);
  }, [bubbles.length, isMobile]);

  const onPointerDown = useCallback(
    (id: string, e: React.PointerEvent) => {
      const b = bubbles.find((x) => x.id === id);
      const box = bounds.current?.getBoundingClientRect();
      if (!b || !box) return;
      dragId.current = id;
      offset.current = {
        x: e.clientX - box.left - b.x,
        y: e.clientY - box.top - b.y,
      };
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
    },
    [bubbles]
  );

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    const id = dragId.current;
    const box = bounds.current?.getBoundingClientRect();
    if (!id || !box) return;
    setBubbles((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              x: Math.max(8, Math.min(box.width - 110, e.clientX - box.left - offset.current.x)),
              y: Math.max(8, Math.min(box.height - 44, e.clientY - box.top - offset.current.y)),
              vx: 0,
              vy: 0,
            }
          : b
      )
    );
  }, []);

  const onPointerUp = () => {
    dragId.current = null;
  };

  if (isMobile) {
    return (
      <div className="drag-skills">
        <p className="drag-skills__hint label">Core stack</p>
        <ul className="drag-skills__chips">
          {skills.map((s, i) => (
            <li
              key={s}
              className="drag-skills__chip mono"
              style={{ borderColor: COLORS[i % COLORS.length] }}
            >
              {s}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="drag-skills">
      <p className="drag-skills__hint label">
        Grab the tags — they drift when you let go
      </p>
      <div
        ref={bounds}
        className="drag-skills__arena"
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        {bubbles.map((b, i) => (
          <motion.button
            key={b.id}
            type="button"
            className="drag-skills__bubble mono"
            style={{
              left: b.x,
              top: b.y,
              borderColor: COLORS[i % COLORS.length],
              color: COLORS[i % COLORS.length],
            }}
            onPointerDown={(e) => onPointerDown(b.id, e)}
            whileTap={{ scale: 1.15 }}
          >
            {b.label}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
