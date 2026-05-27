import type { CSSProperties } from "react";
import type { VisitorCard } from "../types/visitor";
import "./VisitorCardDisplay.css";

const ACCENT_VARS: Record<string, string> = {
  cyan: "#00f0ff",
  magenta: "#ff2d6a",
  lime: "#b8ff00",
  violet: "#c9a0ff",
};

type Props = {
  card: VisitorCard;
  size?: "sm" | "md" | "lg";
  interactive?: boolean;
  selected?: boolean;
  onClick?: () => void;
};

export function VisitorCardDisplay({
  card,
  size = "md",
  interactive,
  selected,
  onClick,
}: Props) {
  const accent = ACCENT_VARS[card.accent] ?? ACCENT_VARS.cyan;
  const Tag = interactive ? "button" : "article";

  return (
    <Tag
      type={interactive ? "button" : undefined}
      className={`vcard vcard--${card.layout} vcard--${size} ${selected ? "vcard--selected" : ""} ${interactive ? "vcard--interactive" : ""}`}
      style={{ "--vc-accent": accent } as CSSProperties}
      onClick={onClick}
    >
      <span className="vcard__sticker" aria-hidden>
        {card.sticker}
      </span>
      <header className="vcard__head">
        <h3 className="vcard__name display">{card.displayName}</h3>
        <p className="vcard__handle mono">{card.handle}</p>
      </header>
      <p className="vcard__role mono">{card.roleLine}</p>
      <p className="vcard__message body">{card.message}</p>
      <footer className="vcard__foot mono">
        <span className="vcard__layout-tag">{card.layout}</span>
        {card.isGuest && <span className="vcard__badge">guest pass</span>}
        {card.isSeed && <span className="vcard__badge">gallery pick</span>}
      </footer>
    </Tag>
  );
}
