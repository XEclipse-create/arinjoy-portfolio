import { useState } from "react";
import { motion } from "framer-motion";
import { site } from "../data/site";
import { useSound } from "../context/SoundContext";
import { getSoundPref, type SoundPref } from "../lib/soundPrefs";
import { useClock } from "../hooks/useClock";
import "./WelcomeGate.css";

type WelcomeGateProps = {
  returning?: boolean;
  onExplore: () => void;
  onSkip?: () => void;
  /** Skips the intro and opens the hiring snapshot. */
  onHire: () => void;
};

const SPARKLES = ["⊹", "࣪", "˖", "⋆", ".˚", "˚", ".⋆"];

export function WelcomeGate({ returning, onExplore, onSkip, onHire }: WelcomeGateProps) {
  const time = useClock();
  const { applyPref } = useSound();
  const [sound, setSound] = useState<SoundPref>(() => getSoundPref() ?? "off");
  const firstName = site.name.split(" ")[0];
  const showSkip = !returning && onSkip;

  const proceed = (next: () => void) => {
    applyPref(sound);
    next();
  };

  return (
    <motion.div
      className="welcome"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="welcome__stars" aria-hidden>
        {SPARKLES.map((s, i) => (
          <span
            key={i}
            className="welcome__sparkle"
            style={{
              left: `${8 + (i * 11) % 84}%`,
              top: `${12 + (i * 17) % 72}%`,
              animationDelay: `${i * 0.35}s`,
            }}
          >
            {s}
          </span>
        ))}
      </div>

      <div className="welcome__main">
        <p className="welcome__pre mono">Welcome to</p>
        <h1 className="welcome__title display">
          <span className="welcome__title-line">{firstName}&apos;s</span>
          <span className="welcome__title-line welcome__title-line--world">
            World
          </span>
        </h1>
        <p className="welcome__quote body">{site.quote}</p>

        <fieldset className="welcome__sound">
          <legend className="welcome__sound-label mono">Sound</legend>
          <div className="welcome__sound-options" role="radiogroup" aria-label="Sound">
            <label className="welcome__sound-opt mono">
              <input
                type="radio"
                name="welcome-sound"
                value="on"
                checked={sound === "on"}
                onChange={() => setSound("on")}
              />
              <span>With sound</span>
            </label>
            <label className="welcome__sound-opt mono">
              <input
                type="radio"
                name="welcome-sound"
                value="off"
                checked={sound === "off"}
                onChange={() => setSound("off")}
              />
              <span>Silent</span>
            </label>
          </div>
        </fieldset>

        <div
          className={`welcome__actions ${!showSkip ? "welcome__actions--solo" : ""}`}
        >
          <button
            type="button"
            className="welcome__btn welcome__btn--primary mono"
            onClick={() => proceed(onExplore)}
          >
            explore →
          </button>
          {showSkip && (
            <button
              type="button"
              className="welcome__btn welcome__btn--ghost mono"
              onClick={() => proceed(onSkip!)}
            >
              skip intro
            </button>
          )}
        </div>
        {showSkip && (
          <p className="welcome__hint body">
            Skip creates a <strong>Guest</strong> pass and jumps straight in.
          </p>
        )}
        <button
          type="button"
          className="welcome__hire mono"
          onClick={() => proceed(onHire)}
        >
          Hiring? Get the 30-second summary →
        </button>
      </div>

      <footer className="welcome__footer">
        <span className="welcome__clock mono">{time}</span>
        <span className="welcome__status mono">all systems operational</span>
      </footer>
    </motion.div>
  );
}
