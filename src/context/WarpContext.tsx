import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { soundEngine } from "../audio/soundEngine";

type WarpContextValue = {
  intensity: number;
  setIntensity: (v: number) => void;
  glitchPulse: () => void;
  glitching: boolean;
};

const WarpContext = createContext<WarpContextValue | null>(null);

function applyWarpStyles(intensity: number) {
  const w = intensity / 100;
  const root = document.documentElement;

  root.style.setProperty("--warp", String(w));
  root.style.setProperty("--warp-skew", `${(intensity - 50) * 0.08}deg`);
  root.style.setProperty("--warp-scale", String(1 + w * 0.02));
  root.style.setProperty("--warp-tracking", `${w * 0.06}em`);
  root.style.setProperty("--warp-split", `${w * 3}px`);
  root.style.setProperty("--warp-blur", `${Math.max(0, (intensity - 55) * 0.08)}px`);
  root.dataset.warpIntensity = String(intensity);

  root.classList.toggle("warp-text-mid", intensity > 40);
  root.classList.toggle("warp-text-high", intensity > 65);
  document
    .querySelector(".page__content")
    ?.classList.toggle("warp-high", intensity > 65);
}

export function WarpProvider({ children }: { children: ReactNode }) {
  const [intensity, setIntensityState] = useState(35);
  const [glitching, setGlitching] = useState(false);

  const setIntensity = useCallback((v: number) => {
    setIntensityState(v);
    applyWarpStyles(v);
    soundEngine.playWarpShift(v);
  }, []);

  useEffect(() => {
    applyWarpStyles(intensity);
  }, [intensity]);

  const glitchPulse = useCallback(() => {
    setGlitching(true);
    soundEngine.playGlitch();
    document.documentElement.classList.add("glitch-active");
    const t = setTimeout(() => {
      setGlitching(false);
      document.documentElement.classList.remove("glitch-active");
    }, 550);
    return () => clearTimeout(t);
  }, []);

  return (
    <WarpContext.Provider
      value={{ intensity, setIntensity, glitchPulse, glitching }}
    >
      {children}
    </WarpContext.Provider>
  );
}

export function useWarp() {
  const ctx = useContext(WarpContext);
  if (!ctx) throw new Error("useWarp must be used within WarpProvider");
  return ctx;
}
