import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useSound } from "../context/SoundContext";
import "./SoundToggle.css";

export function SoundToggle() {
  const { enabled, toggle } = useSound();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return createPortal(
    <button
      type="button"
      className={`sound-toggle site-chrome mono ${enabled ? "sound-toggle--on" : ""}`}
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={enabled ? "Turn ambient music off" : "Turn ambient music on"}
    >
      <span className="sound-toggle__waves" aria-hidden>
        <span />
        <span />
        <span />
      </span>
      {enabled ? "Sound on" : "Sound off"}
    </button>,
    document.body
  );
}
