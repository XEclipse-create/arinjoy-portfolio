import type { VisitorCard } from "../types/visitor";

const t = (iso: string) => new Date(iso).getTime();

/** Inspiration cards — gallery “other designs” */
export const seedVisitorCards: VisitorCard[] = [
  {
    id: "seed-maya",
    isSeed: true,
    displayName: "Maya Chen",
    handle: "@mayacodes",
    roleLine: "Creative technologist",
    message: "Here for the pixels and the possibilities.",
    layout: "neon",
    accent: "cyan",
    sticker: "✦",
    createdAt: t("2025-01-12"),
    updatedAt: t("2025-01-12"),
  },
  {
    id: "seed-rio",
    isSeed: true,
    displayName: "Rio Alvarez",
    handle: "@rio.builds",
    roleLine: "Design engineer",
    message: "Sketching interfaces between dreams and deploy.",
    layout: "retro",
    accent: "magenta",
    sticker: "◈",
    createdAt: t("2025-02-03"),
    updatedAt: t("2025-02-03"),
  },
  {
    id: "seed-sam",
    isSeed: true,
    displayName: "Sam Okonkwo",
    handle: "@sam.o",
    roleLine: "ML researcher",
    message: "Curious about agents, kind about humans.",
    layout: "minimal",
    accent: "lime",
    sticker: "☽",
    createdAt: t("2025-02-18"),
    updatedAt: t("2025-02-18"),
  },
  {
    id: "seed-luna",
    isSeed: true,
    displayName: "Luna Park",
    handle: "@lunapark",
    roleLine: "Product designer",
    message: "Collecting micro-interactions like seashells.",
    layout: "cosmic",
    accent: "violet",
    sticker: "⋆",
    createdAt: t("2025-03-01"),
    updatedAt: t("2025-03-01"),
  },
  {
    id: "seed-alex",
    isSeed: true,
    displayName: "Alex Kim",
    handle: "@alexkm",
    roleLine: "Full-stack builder",
    message: "Shipped three side quests before breakfast.",
    layout: "neon",
    accent: "magenta",
    sticker: "⚡",
    createdAt: t("2025-03-14"),
    updatedAt: t("2025-03-14"),
  },
  {
    id: "seed-noa",
    isSeed: true,
    displayName: "Noa Weiss",
    handle: "@noa.w",
    roleLine: "Writer · developer",
    message: "Stories first, syntax second.",
    layout: "retro",
    accent: "cyan",
    sticker: "❋",
    createdAt: t("2025-04-02"),
    updatedAt: t("2025-04-02"),
  },
];

export const layoutOptions = [
  { id: "minimal" as const, label: "Minimal", desc: "Clean type, quiet frame" },
  { id: "neon" as const, label: "Neon", desc: "Glow borders, terminal vibe" },
  { id: "retro" as const, label: "Retro", desc: "Chunky grid, bold blocks" },
  { id: "cosmic" as const, label: "Cosmic", desc: "Starfield, soft orbit" },
];

export const accentOptions = [
  { id: "cyan" as const, color: "#00f0ff" },
  { id: "magenta" as const, color: "#ff2d6a" },
  { id: "lime" as const, color: "#b8ff00" },
  { id: "violet" as const, color: "#c9a0ff" },
];

export const stickerOptions = ["✦", "⋆", "◈", "☽", "⚡", "❋", "✧", "◎", "♡", "▲"];
