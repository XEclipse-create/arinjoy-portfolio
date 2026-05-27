import { motion, AnimatePresence } from "framer-motion";
import { site } from "../data/site";
import { useSound } from "../context/SoundContext";
import "./MenuOverlay.css";

const links = [
  { href: "#work", label: "works" },
  { href: "#about", label: "about" },
  { href: "#resume", label: "resume" },
  { href: "#contact", label: "contact" },
];

type MenuOverlayProps = {
  open: boolean;
  onClose: () => void;
};

export function MenuOverlay({ open, onClose }: MenuOverlayProps) {
  const { playHover, playClick } = useSound();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="menu-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <motion.div
            className="menu-overlay__backdrop"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <button
              type="button"
              className="menu-overlay__close"
              onClick={() => {
                playClick();
                onClose();
              }}
              data-cursor="hover"
              aria-label="Close menu"
            >
              close
            </button>

            <nav className="menu-overlay__nav" aria-label="Menu">
              {links.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  className="menu-overlay__link display"
                  onClick={() => {
                    playClick();
                    onClose();
                  }}
                  onMouseEnter={playHover}
                  data-cursor="hover"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.15 + i * 0.08,
                    duration: 0.6,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <a
              href={`mailto:${site.email}`}
              className="menu-overlay__email"
              onMouseEnter={playHover}
              onClick={playClick}
              data-cursor="hover"
            >
              {site.email}
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
