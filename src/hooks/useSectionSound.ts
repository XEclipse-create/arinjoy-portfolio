import { useEffect, useRef } from "react";
import { useSound } from "../context/SoundContext";

const SECTIONS = ["work", "about", "resume", "contact"];

export function useSectionSound(active: boolean) {
  const { playSection, enabled } = useSound();
  const seen = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (!active || !enabled) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          if (!SECTIONS.includes(id) || seen.current.has(id)) return;
          seen.current.add(id);
          playSection();
        });
      },
      { threshold: 0.35 }
    );

    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [active, enabled, playSection]);
}
