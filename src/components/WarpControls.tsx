import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useWarp } from "../context/WarpContext";
import "./WarpControls.css";

export function WarpControls() {
  const { intensity, setIntensity, glitchPulse, effectsEnabled } = useWarp();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted || !effectsEnabled) return null;

  return createPortal(
    <div className="warp-controls site-chrome">
      <span className="warp-controls__label mono">Reality warp</span>
      <input
        type="range"
        min={0}
        max={100}
        value={intensity}
        onChange={(e) => setIntensity(Number(e.target.value))}
        onInput={(e) => setIntensity(Number(e.currentTarget.value))}
        className="warp-controls__slider"
        aria-label="Distortion intensity"
      />
      <button
        type="button"
        className="warp-controls__btn mono"
        onClick={glitchPulse}
      >
        Pulse glitch
      </button>
    </div>,
    document.body
  );
}
