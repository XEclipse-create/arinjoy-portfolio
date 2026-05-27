import { motion } from "framer-motion";

type SplitTextProps = {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "p" | "span";
};

export function SplitText({
  text,
  className = "",
  delay = 0,
  as: Tag = "span",
}: SplitTextProps) {
  const words = text.split(" ");

  return (
    <Tag className={className} aria-label={text}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="split-text">
        {words.map((word, i) => (
          <span key={i} className="split-text__word">
            {word.split("").map((char, j) => (
              <motion.span
                key={j}
                className="split-text__char"
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.75,
                  delay: delay + i * 0.06 + j * 0.02,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {char}
              </motion.span>
            ))}
            {i < words.length - 1 && (
              <motion.span
                className="split-text__char split-text__space"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: delay + i * 0.06, duration: 0.3 }}
              >
                &nbsp;
              </motion.span>
            )}
          </span>
        ))}
      </span>
    </Tag>
  );
}
