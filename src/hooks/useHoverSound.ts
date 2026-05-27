import { useEffect } from "react";
import { soundEngine } from "../audio/soundEngine";

export function useHoverSound(enabled = true) {
  useEffect(() => {
    if (!enabled) return;

    const onOver = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest(
        "a, button, [data-cursor='hover'], input[type='range'], .work-card, .lab__well"
      );
      if (!el) return;

      if (el.matches("a")) soundEngine.playHoverLink();
      else if (el.matches('input[type="range"]')) soundEngine.playHoverSoft();
      else soundEngine.playHover();
    };

    document.addEventListener("mouseover", onOver, { passive: true });
    return () => document.removeEventListener("mouseover", onOver);
  }, [enabled]);
}
