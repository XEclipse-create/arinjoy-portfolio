export type CardLayout = "minimal" | "neon" | "retro" | "cosmic";
export type CardAccent = "cyan" | "magenta" | "lime" | "violet";

export type VisitorCard = {
  id: string;
  ownerId?: string;
  isSeed?: boolean;
  isGuest?: boolean;
  displayName: string;
  handle: string;
  roleLine: string;
  message: string;
  layout: CardLayout;
  accent: CardAccent;
  sticker: string;
  createdAt: number;
  updatedAt: number;
};

export type VisitorCardDraft = Omit<
  VisitorCard,
  "id" | "createdAt" | "updatedAt" | "ownerId" | "isSeed"
>;
