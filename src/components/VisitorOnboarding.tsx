import { useState } from "react";
import { motion } from "framer-motion";
import type { CardAccent, CardLayout, VisitorCardDraft } from "../types/visitor";
import {
  accentOptions,
  layoutOptions,
  stickerOptions,
} from "../data/visitorSeeds";
import { createCard, ensureGuestCard } from "../lib/visitorStore";
import { VisitorCardDisplay } from "./VisitorCardDisplay";
import "./VisitorOnboarding.css";

const defaultDraft = (): VisitorCardDraft => ({
  displayName: "",
  handle: "",
  roleLine: "",
  message: "",
  layout: "neon",
  accent: "cyan",
  sticker: "✦",
});

type Props = {
  onComplete: () => void;
  onSkip: () => void;
};

export function VisitorOnboarding({ onComplete, onSkip }: Props) {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState(defaultDraft);

  const patch = (p: Partial<VisitorCardDraft>) =>
    setDraft((d) => ({ ...d, ...p }));

  const previewCard = {
    ...draft,
    id: "preview",
    createdAt: Date.now(),
    updatedAt: Date.now(),
    displayName: draft.displayName || "Your Name",
    handle: draft.handle || "@you",
    roleLine: draft.roleLine || "Your role",
    message: draft.message || "A line about why you stopped by.",
  };

  const canNext =
    step === 0
      ? draft.displayName.trim().length >= 2
      : step === 1
        ? true
        : draft.message.trim().length >= 4;

  const handleSkip = () => {
    ensureGuestCard();
    onSkip();
  };

  const submit = () => {
    const handle = draft.handle.trim()
      ? draft.handle.startsWith("@")
        ? draft.handle
        : `@${draft.handle}`
      : `@${draft.displayName.toLowerCase().replace(/\s+/g, "")}`;
    createCard({
      ...draft,
      displayName: draft.displayName.trim(),
      handle,
      roleLine: draft.roleLine.trim() || "Visitor",
      message: draft.message.trim(),
    });
    onComplete();
  };

  return (
    <motion.div
      className="onboard"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
    >
      <header className="onboard__head">
        <span className="label">Visitor pass</span>
        <h1 className="onboard__title display">Make your card</h1>
        <p className="body onboard__sub">
          Leave a card in the gallery. Edit it anytime from Visitors. Acts as your login
        </p>
        <div className="onboard__steps mono" aria-hidden>
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`onboard__step-dot ${i <= step ? "onboard__step-dot--on" : ""}`}
            />
          ))}
        </div>
      </header>

      <div className="onboard__grid">
        <div className="onboard__form">
          {step === 0 && (
            <div className="onboard__fields">
              <label className="onboard__field">
                <span className="mono">Display name</span>
                <input
                  value={draft.displayName}
                  onChange={(e) => patch({ displayName: e.target.value })}
                  placeholder="Alex Rivera"
                  maxLength={32}
                  autoFocus
                />
              </label>
              <label className="onboard__field">
                <span className="mono">Handle</span>
                <input
                  value={draft.handle}
                  onChange={(e) => patch({ handle: e.target.value })}
                  placeholder="@alex"
                  maxLength={24}
                />
              </label>
              <label className="onboard__field">
                <span className="mono">Role line</span>
                <input
                  value={draft.roleLine}
                  onChange={(e) => patch({ roleLine: e.target.value })}
                  placeholder="Design engineer"
                  maxLength={48}
                />
              </label>
            </div>
          )}

          {step === 1 && (
            <div className="onboard__fields">
              <p className="mono onboard__label">Card layout</p>
              <div className="onboard__layout-grid">
                {layoutOptions.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    className={`onboard__pick ${draft.layout === l.id ? "onboard__pick--on" : ""}`}
                    onClick={() => patch({ layout: l.id as CardLayout })}
                  >
                    <span className="display">{l.label}</span>
                    <span className="body">{l.desc}</span>
                  </button>
                ))}
              </div>
              <p className="mono onboard__label">Accent</p>
              <div className="onboard__accent-row">
                {accentOptions.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    className={`onboard__accent ${draft.accent === a.id ? "onboard__accent--on" : ""}`}
                    style={{ "--swatch": a.color } as React.CSSProperties}
                    aria-label={a.id}
                    onClick={() => patch({ accent: a.id as CardAccent })}
                  />
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="onboard__fields">
              <label className="onboard__field">
                <span className="mono">Message on card</span>
                <textarea
                  value={draft.message}
                  onChange={(e) => patch({ message: e.target.value })}
                  placeholder="Why you're here, what you're exploring…"
                  maxLength={120}
                  rows={3}
                />
              </label>
              <p className="mono onboard__label">Sticker</p>
              <div className="onboard__sticker-row">
                {stickerOptions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={`onboard__sticker ${draft.sticker === s ? "onboard__sticker--on" : ""}`}
                    onClick={() => patch({ sticker: s })}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="onboard__nav">
            {step > 0 && (
              <button
                type="button"
                className="onboard__btn mono"
                onClick={() => setStep((s) => s - 1)}
              >
                ← Back
              </button>
            )}
            <button
              type="button"
              className="onboard__btn onboard__btn--primary mono"
              disabled={!canNext}
              onClick={() => {
                if (step < 2) setStep((s) => s + 1);
                else submit();
              }}
            >
              {step < 2 ? "Continue →" : "Add to gallery"}
            </button>
            <button
              type="button"
              className="onboard__btn onboard__btn--ghost mono"
              onClick={handleSkip}
            >
              Skip — use Guest pass
            </button>
          </div>
        </div>

        <aside className="onboard__preview">
          <p className="mono onboard__preview-label">Live preview</p>
          <VisitorCardDisplay card={previewCard} size="lg" />
        </aside>
      </div>
    </motion.div>
  );
}
