import type { VisitorCard, VisitorCardDraft } from "../types/visitor";
import { seedVisitorCards } from "../data/visitorSeeds";

const CARDS_KEY = "portfolio-visitor-cards";
const OWNER_KEY = "portfolio-visitor-owner-id";
const MY_CARD_KEY = "portfolio-my-visitor-card-id";
const SESSION_KEY = "portfolio-visitor-session";

function readRaw(): VisitorCard[] {
  try {
    const raw = localStorage.getItem(CARDS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as VisitorCard[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeRaw(cards: VisitorCard[]) {
  localStorage.setItem(CARDS_KEY, JSON.stringify(cards));
}

export function getOwnerId(): string {
  let id = localStorage.getItem(OWNER_KEY);
  if (!id) {
    id = `visitor-${crypto.randomUUID().slice(0, 8)}`;
    localStorage.setItem(OWNER_KEY, id);
  }
  return id;
}

export function getMyCardId(): string | null {
  return localStorage.getItem(MY_CARD_KEY);
}

export function setMyCardId(id: string) {
  localStorage.setItem(MY_CARD_KEY, id);
}

export function markSessionActive() {
  localStorage.setItem(SESSION_KEY, "1");
}

export function hasCustomCard(): boolean {
  const card = getMyCard();
  return (
    card !== null &&
    !card.isSeed &&
    !card.isGuest &&
    card.ownerId === getOwnerId()
  );
}

export function isGuestSession(): boolean {
  const card = getMyCard();
  return (
    card !== null &&
    !card.isSeed &&
    card.isGuest === true &&
    card.ownerId === getOwnerId()
  );
}

export function needsCardOnboarding(): boolean {
  const card = getMyCard();
  if (!card || card.isSeed) return true;
  if (card.ownerId !== getOwnerId()) return true;
  return card.isGuest === true;
}

export function isLoggedIn(): boolean {
  const card = getMyCard();
  if (
    card === null ||
    card.isSeed ||
    card.ownerId !== getOwnerId()
  ) {
    return false;
  }
  if (localStorage.getItem(SESSION_KEY) !== "1") {
    markSessionActive();
  }
  return true;
}

export function getUserCards(): VisitorCard[] {
  const ownerId = getOwnerId();
  return readRaw().filter((c) => c.ownerId === ownerId && !c.isSeed);
}

export function getMyCard(): VisitorCard | null {
  const myId = getMyCardId();
  if (!myId) return getUserCards()[0] ?? null;
  const fromStore = readRaw().find((c) => c.id === myId);
  if (fromStore) return fromStore;
  return getAllCards().find((c) => c.id === myId) ?? null;
}

export function getAllCards(): VisitorCard[] {
  const user = readRaw();
  const seedIds = new Set(seedVisitorCards.map((s) => s.id));
  const merged = [
    ...seedVisitorCards,
    ...user.filter((c) => !seedIds.has(c.id)),
  ];
  return merged.sort((a, b) => b.updatedAt - a.updatedAt);
}

export function createCard(
  draft: VisitorCardDraft,
  opts?: { isGuest?: boolean }
): VisitorCard {
  const now = Date.now();
  const card: VisitorCard = {
    ...draft,
    id: `card-${crypto.randomUUID().slice(0, 10)}`,
    ownerId: getOwnerId(),
    isGuest: opts?.isGuest,
    createdAt: now,
    updatedAt: now,
  };
  const cards = readRaw();
  cards.push(card);
  writeRaw(cards);
  setMyCardId(card.id);
  markSessionActive();
  return card;
}

export function createGuestCard(): VisitorCard {
  const existing = getMyCard();
  if (existing && existing.ownerId === getOwnerId()) {
    markSessionActive();
    return existing;
  }
  return createCard(
    {
      displayName: "Guest",
      handle: "@guest",
      roleLine: "Just passing through",
      message: "Exploring the portfolio without a custom pass.",
      layout: "minimal",
      accent: "violet",
      sticker: "◎",
    },
    { isGuest: true }
  );
}

export function ensureGuestCard(): VisitorCard {
  return createGuestCard();
}

export function updateCard(
  id: string,
  patch: Partial<VisitorCardDraft>
): VisitorCard | null {
  const cards = readRaw();
  const idx = cards.findIndex((c) => c.id === id && c.ownerId === getOwnerId());
  if (idx < 0) return null;
  const updated: VisitorCard = {
    ...cards[idx],
    ...patch,
    isGuest: false,
    updatedAt: Date.now(),
  };
  cards[idx] = updated;
  writeRaw(cards);
  return updated;
}

export function hasVisitorCard(): boolean {
  return isLoggedIn();
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(MY_CARD_KEY);
}
