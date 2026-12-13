import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { site } from "../data/site";
import { LAYOUT } from "../lib/breakpoints";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { openHiringSnapshot } from "../lib/hiring";
import "./Navigation.css";

const links = [
  { href: "#work", num: "01", label: "Work" },
  { href: "#about", num: "02", label: "About" },
  { href: "#playground", num: "03", label: "Lab" },
  { href: "#visitors", num: "04", label: "Visitors" },
  { href: "#experience", num: "05", label: "Experience" },
  { href: "#contact", num: "06", label: "Contact" },
];

export function Navigation() {
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const isMobile = useMediaQuery(LAYOUT.mobileNav);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = "";
    }
  }, [menuOpen]);

  useEffect(() => {
    if (isMobile) return;
    const onScroll = () =>
      setHidden(window.scrollY > window.innerHeight * 0.85);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isMobile]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    document.body.classList.toggle("nav-open", menuOpen);
    return () => {
      document.body.style.overflow = "";
      document.body.classList.remove("nav-open");
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const navClass = `nav site-chrome ${!isMobile && hidden ? "nav--hidden" : ""}`;

  const navInner = (
    <>
      <a href="#top" className="nav__logo mono" onClick={closeMenu}>
        AB
      </a>

      {!isMobile && (
        <nav className="nav__links" aria-label="Primary">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="nav__link">
              <span className="nav__num mono">{l.num}</span>
              <span className="nav__label">{l.label}</span>
            </a>
          ))}
        </nav>
      )}

      {isMobile ? (
        <button
          type="button"
          className="nav__burger mono"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      ) : (
        <button
          type="button"
          className="nav__cta mono link-hover"
          onClick={openHiringSnapshot}
        >
          Hiring snapshot
        </button>
      )}
    </>
  );

  const chrome = (
    <>
      {isMobile ? (
        <header className={navClass}>{navInner}</header>
      ) : (
        <motion.header
          className={navClass}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          {navInner}
        </motion.header>
      )}

      <AnimatePresence>
        {isMobile && menuOpen && (
          <motion.div
            className="nav__overlay site-chrome"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <nav className="nav__overlay-inner" aria-label="Mobile">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  className="nav__overlay-link display"
                  onClick={closeMenu}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <span className="mono nav__overlay-num">{l.num}</span>
                  {l.label}
                </motion.a>
              ))}
              <button
                type="button"
                className="nav__overlay-hire mono"
                onClick={() => {
                  closeMenu();
                  openHiringSnapshot();
                }}
              >
                Hiring snapshot →
              </button>
              <a
                href={`mailto:${site.email}`}
                className="nav__overlay-email mono"
                onClick={closeMenu}
              >
                {site.email}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );

  if (!mounted) return null;
  return createPortal(chrome, document.body);
}
