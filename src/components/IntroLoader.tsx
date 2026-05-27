import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { site } from "../data/site";
import "./IntroLoader.css";

type IntroLoaderProps = {
  returning?: boolean;
  onComplete: () => void;
};

const LINES = ["boot", "sync", "ready"];

export function IntroLoader({ returning, onComplete }: IntroLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [lineIdx, setLineIdx] = useState(0);

  useEffect(() => {
    const duration = returning ? 900 : 2200;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const p = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(p);
      setLineIdx(Math.min(LINES.length - 1, Math.floor((p / 100) * LINES.length)));

      if (elapsed >= duration) {
        onComplete();
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [returning, onComplete]);

  return (
    <motion.div
      className="intro-loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="intro-loader__scan" aria-hidden />
      <p className="intro-loader__mono mono">
        {returning ? "welcome back" : "initializing"}
      </p>
      <h1 className="intro-loader__mark display">AB</h1>
      <p className="intro-loader__name mono">{site.name}</p>
      <div className="intro-loader__bar">
        <span
          className="intro-loader__fill"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="intro-loader__status mono">
        {LINES[lineIdx]}… {progress}%
      </p>
    </motion.div>
  );
}
