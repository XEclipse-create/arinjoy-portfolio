import { useEffect, useRef } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import { usePointer } from "../hooks/usePointer";
import { useWarp } from "../context/WarpContext";
import "./Portrait.css";

const SRC = "/arinjoy.png";

type PortraitProps = {
  variant?: "hero" | "about";
  className?: string;
};

export function Portrait({ variant = "hero", className = "" }: PortraitProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { nx, ny } = usePointer();
  const { intensity, glitching } = useWarp();

  const w = intensity / 100;
  const spring = { stiffness: 120, damping: 18 };

  const rx = useSpring(0, spring);
  const ry = useSpring(0, spring);
  const shiftX = useSpring(0, spring);
  const shiftY = useSpring(0, spring);
  const shiftX2 = useSpring(0, spring);

  useEffect(() => {
    rx.set((ny - 0.5) * -14 * (0.5 + w));
    ry.set((nx - 0.5) * 18 * (0.5 + w));
    shiftX.set((nx - 0.5) * 28 * w);
    shiftY.set((ny - 0.5) * 20 * w);
    shiftX2.set((nx - 0.5) * -22 * w);
  }, [nx, ny, w, rx, ry, shiftX, shiftY, shiftX2]);

  const transform = useTransform(
    [rx, ry],
    ([x, y]) => `perspective(900px) rotateX(${x}deg) rotateY(${y}deg)`
  );

  return (
    <div
      ref={ref}
      className={`portrait portrait--${variant} ${className} ${glitching ? "portrait--glitch" : ""}`}
      data-cursor="hover"
      data-cursor-label="Distort"
    >
      <motion.div className="portrait__frame" style={{ transform }}>
        <div className="portrait__scan" aria-hidden />
        <div className="portrait__ring portrait__ring--1" aria-hidden />
        <div className="portrait__ring portrait__ring--2" aria-hidden />

        <img
          src={SRC}
          alt="Arinjoy Banerjee"
          className="portrait__layer portrait__layer--base"
          draggable={false}
        />
        <motion.img
          src={SRC}
          alt=""
          aria-hidden
          className="portrait__layer portrait__layer--r"
          style={{ x: shiftX, y: shiftY }}
          draggable={false}
        />
        <motion.img
          src={SRC}
          alt=""
          aria-hidden
          className="portrait__layer portrait__layer--b"
          style={{ x: shiftX2, y: shiftY }}
          draggable={false}
        />

        <div className="portrait__coords mono" aria-hidden>
          <span>
            {Math.round(nx * 100).toString().padStart(3, "0")} ·{" "}
            {Math.round(ny * 100).toString().padStart(3, "0")}
          </span>
        </div>
      </motion.div>

      {variant === "hero" && (
        <svg className="portrait__orbit" viewBox="0 0 200 200" aria-hidden>
          <defs>
            <path
              id="orbitPath"
              d="M 100,100 m -75,0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
            />
          </defs>
          <text className="portrait__orbit-text mono">
            <textPath href="#orbitPath" startOffset="0%">
              ARINJOY · SDE II · HERE · MUMBAI · AI · REACT ·
            </textPath>
          </text>
        </svg>
      )}
    </div>
  );
}
