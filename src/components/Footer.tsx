import { site } from "../data/site";
import "./Footer.css";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <span className="footer__name display">{site.name}</span>
        <span className="mono footer__copy">
          © {site.year} — Crafted with intent
        </span>
        <span className="mono footer__loc">{site.location}</span>
      </div>
    </footer>
  );
}
