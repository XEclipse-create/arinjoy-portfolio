import { useCallback, useMemo, useState } from "react";
import type { CardAccent, CardLayout, VisitorCard } from "../types/visitor";
import {
  accentOptions,
  layoutOptions,
  stickerOptions,
} from "../data/visitorSeeds";
import {
  getAllCards,
  getMyCard,
  getOwnerId,
  needsCardOnboarding,
  updateCard,
} from "../lib/visitorStore";
import { VisitorCardDisplay } from "./VisitorCardDisplay";
import { ScrollReveal } from "./ScrollReveal";
import "./VisitorGallery.css";

type Filter = "all" | "seeds" | "yours";

export function VisitorGallery() {
  const [filter, setFilter] = useState<Filter>("all");
  const [cards, setCards] = useState(getAllCards);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [editDraft, setEditDraft] = useState<VisitorCard | null>(null);

  const myCard = getMyCard();
  const ownerId = getOwnerId();

  const refresh = useCallback(() => {
    setCards(getAllCards());
  }, []);

  const filtered = useMemo(() => {
    if (filter === "seeds") return cards.filter((c) => c.isSeed);
    if (filter === "yours")
      return cards.filter((c) => c.ownerId === ownerId && !c.isSeed);
    return cards;
  }, [cards, filter, ownerId]);

  const selected =
    filtered.find((c) => c.id === selectedId) ??
    (filter === "yours" && myCard ? myCard : filtered[0]) ??
    null;

  const isMine = (c: VisitorCard) =>
    !c.isSeed && c.ownerId === ownerId;

  const startEdit = (card: VisitorCard) => {
    setEditDraft({ ...card });
    setEditing(true);
  };

  const saveEdit = () => {
    if (!editDraft || !isMine(editDraft)) return;
    const handle = editDraft.handle.trim().startsWith("@")
      ? editDraft.handle
      : `@${editDraft.handle.replace(/^@/, "")}`;
    updateCard(editDraft.id, {
      displayName: editDraft.displayName.trim(),
      handle,
      roleLine: editDraft.roleLine.trim(),
      message: editDraft.message.trim(),
      layout: editDraft.layout,
      accent: editDraft.accent,
      sticker: editDraft.sticker,
    });
    refresh();
    setEditing(false);
    setEditDraft(null);
  };

  return (
    <ScrollReveal as="section" id="visitors" className="visitors" delay={0.06}>
      <header className="visitors__head">
        <span className="label">Visitor gallery</span>
        <h2 className="visitors__title display">Cards in orbit</h2>
        <p className="body visitors__desc">
          Browse design inspiration from gallery picks, or find your visitor pass
          to view and edit. Cards live in your browser — share the vibe, not PII.
        </p>
      </header>

      {myCard?.isGuest && needsCardOnboarding() && (
        <p className="visitors__cta mono">
          You&apos;re on a Guest pass.{" "}
          <button
            type="button"
            className="visitors__cta-btn"
            onClick={() =>
              window.dispatchEvent(new CustomEvent("portfolio:open-onboarding"))
            }
          >
            Design your own card →
          </button>
        </p>
      )}

      <div className="visitors__filters mono">
        {(
          [
            ["all", "All cards"],
            ["seeds", "Gallery picks"],
            ["yours", "Your card"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={`visitors__filter ${filter === id ? "visitors__filter--on" : ""}`}
            onClick={() => {
              setFilter(id);
              setSelectedId(null);
              setEditing(false);
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="visitors__layout">
        <div className="visitors__grid">
          {filtered.map((card) => (
            <VisitorCardDisplay
              key={card.id}
              card={card}
              size="sm"
              interactive
              selected={selected?.id === card.id}
              onClick={() => {
                setSelectedId(card.id);
                setEditing(false);
              }}
            />
          ))}
          {filtered.length === 0 && (
            <p className="visitors__empty body">
              {filter === "yours"
                ? "You haven't created a card yet."
                : "No cards in this view."}
            </p>
          )}
        </div>

        <aside className="visitors__detail">
          {selected ? (
            <>
              {!editing ? (
                <>
                  <VisitorCardDisplay card={selected} size="lg" />
                  {isMine(selected) && (
                    <button
                      type="button"
                      className="visitors__edit mono"
                      onClick={() => startEdit(selected)}
                    >
                      Edit your card
                    </button>
                  )}
                  {selected.isSeed && (
                    <p className="visitors__inspo body">
                      Inspiration layout — duplicate the vibe when editing your
                      own card.
                    </p>
                  )}
                </>
              ) : (
                editDraft && (
                  <div className="visitors__editor">
                    <p className="mono visitors__editor-title">Edit card</p>
                    <label className="visitors__field">
                      <span className="mono">Name</span>
                      <input
                        value={editDraft.displayName}
                        onChange={(e) =>
                          setEditDraft((d) =>
                            d ? { ...d, displayName: e.target.value } : d
                          )
                        }
                      />
                    </label>
                    <label className="visitors__field">
                      <span className="mono">Handle</span>
                      <input
                        value={editDraft.handle}
                        onChange={(e) =>
                          setEditDraft((d) =>
                            d ? { ...d, handle: e.target.value } : d
                          )
                        }
                      />
                    </label>
                    <label className="visitors__field">
                      <span className="mono">Role</span>
                      <input
                        value={editDraft.roleLine}
                        onChange={(e) =>
                          setEditDraft((d) =>
                            d ? { ...d, roleLine: e.target.value } : d
                          )
                        }
                      />
                    </label>
                    <label className="visitors__field">
                      <span className="mono">Message</span>
                      <textarea
                        value={editDraft.message}
                        rows={2}
                        onChange={(e) =>
                          setEditDraft((d) =>
                            d ? { ...d, message: e.target.value } : d
                          )
                        }
                      />
                    </label>
                    <p className="mono visitors__field-label">Layout</p>
                    <div className="visitors__mini-picks">
                      {layoutOptions.map((l) => (
                        <button
                          key={l.id}
                          type="button"
                          className={
                            editDraft.layout === l.id ? "on" : undefined
                          }
                          onClick={() =>
                            setEditDraft((d) =>
                              d ? { ...d, layout: l.id as CardLayout } : d
                            )
                          }
                        >
                          {l.label}
                        </button>
                      ))}
                    </div>
                    <p className="mono visitors__field-label">Accent</p>
                    <div className="visitors__mini-accents">
                      {accentOptions.map((a) => (
                        <button
                          key={a.id}
                          type="button"
                          className={
                            editDraft.accent === a.id ? "on" : undefined
                          }
                          style={
                            { "--sw": a.color } as React.CSSProperties
                          }
                          onClick={() =>
                            setEditDraft((d) =>
                              d ? { ...d, accent: a.id as CardAccent } : d
                            )
                          }
                        />
                      ))}
                    </div>
                    <p className="mono visitors__field-label">Sticker</p>
                    <div className="visitors__mini-stickers">
                      {stickerOptions.slice(0, 8).map((s) => (
                        <button
                          key={s}
                          type="button"
                          className={
                            editDraft.sticker === s ? "on" : undefined
                          }
                          onClick={() =>
                            setEditDraft((d) =>
                              d ? { ...d, sticker: s } : d
                            )
                          }
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                    <div className="visitors__editor-actions">
                      <button
                        type="button"
                        className="mono"
                        onClick={() => setEditing(false)}
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        className="mono visitors__save"
                        onClick={saveEdit}
                      >
                        Save card
                      </button>
                    </div>
                    <VisitorCardDisplay card={editDraft} size="sm" />
                  </div>
                )
              )}
            </>
          ) : (
            <p className="body visitors__pick">Select a card to preview.</p>
          )}
        </aside>
      </div>
    </ScrollReveal>
  );
}
