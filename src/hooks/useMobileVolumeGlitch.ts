import { useCallback, useEffect } from "react";
import { soundEngine } from "../audio/soundEngine";
import { LAYOUT } from "../lib/breakpoints";
import { useMediaQuery } from "./useMediaQuery";
import { useSound } from "../context/SoundContext";

const GLITCH_MS = 480;

export function useMobileVolumeGlitch(active: boolean) {
  const isTouchLayout = useMediaQuery(LAYOUT.belowLaptop);
  const { enabled: soundOn, playGlitch } = useSound();

  const triggerGlitch = useCallback(() => {
    const root = document.documentElement;
    if (root.classList.contains("volume-glitch-active")) return;
    root.classList.add("volume-glitch-active");
    playGlitch();
    window.setTimeout(() => {
      root.classList.remove("volume-glitch-active");
    }, GLITCH_MS);
  }, [playGlitch]);

  useEffect(() => {
    const shouldMonitor = active && isTouchLayout && soundOn;

    if (!shouldMonitor) {
      soundEngine.setVolumeButtonHandler(undefined);
      soundEngine.stopVolumeMonitor();
      document.documentElement.classList.remove("volume-glitch-active");
      return;
    }

    soundEngine.setVolumeButtonHandler(triggerGlitch);
    soundEngine.startVolumeMonitor();

    return () => {
      soundEngine.setVolumeButtonHandler(undefined);
      soundEngine.stopVolumeMonitor();
      document.documentElement.classList.remove("volume-glitch-active");
    };
  }, [active, isTouchLayout, soundOn, triggerGlitch]);
}
