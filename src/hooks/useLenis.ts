import { useEffect } from "react";
import Lenis from "lenis";

function clearLenisArtifacts() {
  const root = document.documentElement;
  root.classList.remove("lenis", "lenis-smooth", "lenis-stopped");
  root.style.removeProperty("overflow");
  document.body.style.removeProperty("overflow");
}

export function useLenis(enabled = true) {
  useEffect(() => {
    if (!enabled) {
      clearLenisArtifacts();
      return;
    }

    document.documentElement.classList.add("lenis", "lenis-smooth");

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      // The chat scrolls its own conversation.
      prevent: (node) => node.classList.contains("aic-popup"),
    });

    let frame: number;
    function raf(time: number) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    }
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      clearLenisArtifacts();
    };
  }, [enabled]);
}
