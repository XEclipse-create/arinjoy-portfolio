/**
 * Chrome DevTools responsive presets (Device Toolbar).
 * Mobile S · Mobile M · Mobile L · Tablet · Laptop · Laptop L · 4K
 */
export const BP = {
  mobileS: 320,
  mobileM: 375,
  mobileL: 425,
  tablet: 768,
  laptop: 1024,
  laptopL: 1440,
  fourK: 2560,
} as const;

export type BreakpointKey = keyof typeof BP;

/** Human-readable labels matching DevTools device names */
export const BP_LABEL: Record<BreakpointKey, string> = {
  mobileS: "Mobile S",
  mobileM: "Mobile M",
  mobileL: "Mobile L",
  tablet: "Tablet",
  laptop: "Laptop",
  laptopL: "Laptop L",
  fourK: "4K",
};

/** Active tier slug for `html[data-bp]` (kebab-case) */
export type BreakpointSlug =
  | "mobile-s"
  | "mobile-m"
  | "mobile-l"
  | "tablet"
  | "laptop"
  | "laptop-l"
  | "4k";

export const BP_SLUG: Record<BreakpointKey, BreakpointSlug> = {
  mobileS: "mobile-s",
  mobileM: "mobile-m",
  mobileL: "mobile-l",
  tablet: "tablet",
  laptop: "laptop",
  laptopL: "laptop-l",
  fourK: "4k",
};

/** `matchMedia` strings — use with `useMediaQuery` */
export const MQ = {
  /** ≤ 320px */
  mobileS: `(max-width: ${BP.mobileS}px)`,
  /** ≤ 375px */
  mobileM: `(max-width: ${BP.mobileM}px)`,
  /** ≤ 425px */
  mobileL: `(max-width: ${BP.mobileL}px)`,
  /** ≤ 767px (below Tablet) */
  phone: `(max-width: ${BP.tablet - 1}px)`,
  belowTablet: `(max-width: ${BP.tablet - 1}px)`,
  /** 768px – 1023px */
  tabletOnly: `(min-width: ${BP.tablet}px) and (max-width: ${BP.laptop - 1}px)`,
  /** ≤ 1023px (below Laptop) */
  belowLaptop: `(max-width: ${BP.laptop - 1}px)`,
  /** ≥ 320px */
  mobileSUp: `(min-width: ${BP.mobileS}px)`,
  /** ≥ 375px */
  mobileMUp: `(min-width: ${BP.mobileM}px)`,
  /** ≥ 425px */
  mobileLUp: `(min-width: ${BP.mobileL}px)`,
  /** ≥ 768px */
  tabletUp: `(min-width: ${BP.tablet}px)`,
  /** ≥ 1024px */
  laptopUp: `(min-width: ${BP.laptop}px)`,
  /** ≥ 1440px */
  laptopLUp: `(min-width: ${BP.laptopL}px)`,
  /** ≥ 2560px */
  fourKUp: `(min-width: ${BP.fourK}px)`,
} as const;

/** Layout helpers used across the app */
export const LAYOUT = {
  /** ≤ 1023px — phone + tablet */
  belowLaptop: MQ.belowLaptop,
  /** Mobile nav + stacked work (below Laptop) */
  mobileNav: MQ.belowLaptop,
  /** Touch-first work / lab layout (below Tablet) */
  phone: MQ.phone,
  tabletUp: MQ.tabletUp,
  laptopUp: MQ.laptopUp,
} as const;

const TIERS: { key: BreakpointKey; min: number }[] = [
  { key: "fourK", min: BP.fourK },
  { key: "laptopL", min: BP.laptopL },
  { key: "laptop", min: BP.laptop },
  { key: "tablet", min: BP.tablet },
  { key: "mobileL", min: BP.mobileL },
  { key: "mobileM", min: BP.mobileM },
  { key: "mobileS", min: BP.mobileS },
];

/** Current DevTools tier from viewport width */
export function getBreakpointKey(width: number): BreakpointKey {
  for (const { key, min } of TIERS) {
    if (width >= min) return key;
  }
  return "mobileS";
}

export function getBreakpointSlug(width: number): BreakpointSlug {
  return BP_SLUG[getBreakpointKey(width)];
}
