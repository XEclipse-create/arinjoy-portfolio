import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { MQ } from "../lib/breakpoints";
import { soundEngine } from "../audio/soundEngine";

type WarpContextValue = {
  intensity: number;
  setIntensity: (v: number) => void;
  glitchPulse: () => void;
  glitching: boolean;
  effectsEnabled: boolean;
};

const WarpContext = createContext<WarpContextValue | null>(null);

function isDesktopWarp() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia(MQ.laptopUp).matches
  );
}

function applyWarpStyles(intensity: number) {
  const root = document.documentElement;
  const effectsOn = isDesktopWarp();

  root.dataset.warpEffects = effectsOn ? "on" : "off";

  if (!effectsOn) {
    root.classList.remove("warp-text-mid", "warp-text-high", "glitch-active");
    root.style.setProperty("--warp", "0");
    root.style.setProperty("--warp-skew", "0deg");
    root.style.setProperty("--warp-scale", "1");
    root.style.setProperty("--warp-tracking", "0em");
    root.style.setProperty("--warp-split", "0px");
    root.style.setProperty("--warp-blur", "0px");
    document.querySelector(".page__content")?.classList.remove("warp-high");
    root.dataset.warpIntensity = String(intensity);
    return;
  }

  const w = intensity / 100;
  root.style.setProperty("--warp", String(w));
  root.style.setProperty("--warp-skew", `${(intensity - 50) * 0.08}deg`);
  root.style.setProperty("--warp-scale", String(1 + w * 0.02));
  root.style.setProperty("--warp-tracking", `${w * 0.06}em`);
  root.style.setProperty("--warp-split", `${w * 3}px`);
  root.style.setProperty(
    "--warp-blur",
    `${Math.max(0, (intensity - 55) * 0.08)}px`
  );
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
  const [effectsEnabled, setEffectsEnabled] = useState(false);

  const setIntensity = useCallback((v: number) => {
    setIntensityState(v);
    applyWarpStyles(v);
    soundEngine.playWarpShift(v);
  }, []);

  useEffect(() => {
    const sync = () => {
      setEffectsEnabled(isDesktopWarp());
      applyWarpStyles(intensity);
    };
    sync();
    const mq = window.matchMedia(MQ.laptopUp);
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [intensity]);

  const glitchPulse = useCallback(() => {
    if (!isDesktopWarp()) return;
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
      value={{
        intensity,
        setIntensity,
        glitchPulse,
        glitching,
        effectsEnabled,
      }}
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
