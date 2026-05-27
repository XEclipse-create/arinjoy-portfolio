import { useCallback, useEffect, useRef, useState } from "react";
import "./ScrambleText.css";

const POOL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";

type ScrambleTextProps = {
  text: string;
  as?: "span" | "h1" | "h2" | "p";
  className?: string;
  trigger?: "hover" | "always";
};

export function ScrambleText({
  text,
  as: Tag = "span",
  className = "",
  trigger = "hover",
}: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const frame = useRef(0);
  const running = useRef(false);

  const scramble = useCallback(() => {
    if (running.current) return;
    running.current = true;
    let iter = 0;
    const max = text.length * 3;

    const tick = () => {
      setDisplay(
        text
          .split("")
          .map((char, i) => {
            if (char === " ") return " ";
            if (iter / 3 > i) return text[i];
            return POOL[Math.floor(Math.random() * POOL.length)];
          })
          .join("")
      );
      iter++;
      if (iter < max) {
        frame.current = requestAnimationFrame(tick);
      } else {
        setDisplay(text);
        running.current = false;
      }
    };
    tick();
  }, [text]);

  useEffect(() => {
    if (trigger === "always") scramble();
    return () => cancelAnimationFrame(frame.current);
  }, [trigger, scramble, text]);

  return (
    <Tag
      className={`scramble ${className}`}
      onMouseEnter={trigger === "hover" ? scramble : undefined}
      onFocus={trigger === "hover" ? scramble : undefined}
      tabIndex={trigger === "hover" ? 0 : undefined}
      data-cursor="hover"
    >
      {display}
    </Tag>
  );
}
