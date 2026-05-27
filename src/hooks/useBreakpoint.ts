import { useEffect, useState } from "react";
import {
  BP,
  BP_LABEL,
  BP_SLUG,
  MQ,
  getBreakpointKey,
  type BreakpointKey,
  type BreakpointSlug,
} from "../lib/breakpoints";
import { useMediaQuery } from "./useMediaQuery";

export type BreakpointState = {
  /** Active Chrome DevTools tier */
  key: BreakpointKey;
  slug: BreakpointSlug;
  label: string;
  width: number;
  isMobileS: boolean;
  isMobileM: boolean;
  isMobileL: boolean;
  isTablet: boolean;
  isLaptop: boolean;
  isLaptopL: boolean;
  is4K: boolean;
  /** < 768px */
  isPhone: boolean;
  /** 768px – 1023px */
  isTabletOnly: boolean;
  /** < 1024px */
  isBelowLaptop: boolean;
  /** ≥ 1024px */
  isLaptopUp: boolean;
};

function buildState(width: number): BreakpointState {
  const key = getBreakpointKey(width);
  return {
    key,
    slug: BP_SLUG[key],
    label: BP_LABEL[key],
    width,
    isMobileS: key === "mobileS",
    isMobileM: key === "mobileM",
    isMobileL: key === "mobileL",
    isTablet: key === "tablet",
    isLaptop: key === "laptop",
    isLaptopL: key === "laptopL",
    is4K: key === "fourK",
    isPhone: width < BP.tablet,
    isTabletOnly: width >= BP.tablet && width < BP.laptop,
    isBelowLaptop: width < BP.laptop,
    isLaptopUp: width >= BP.laptop,
  };
}

export function useBreakpoint(): BreakpointState {
  const [state, setState] = useState<BreakpointState>(() =>
    typeof window === "undefined"
      ? buildState(BP.mobileM)
      : buildState(window.innerWidth)
  );

  useEffect(() => {
    const update = () => setState(buildState(window.innerWidth));
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  return state;
}

/** Sets `html[data-bp]` for tier-specific CSS (DevTools-aligned) */
export function useBreakpointAttribute() {
  const { slug } = useBreakpoint();
  useEffect(() => {
    document.documentElement.dataset.bp = slug;
    return () => {
      delete document.documentElement.dataset.bp;
    };
  }, [slug]);
}

/** Convenience booleans from standard layout MQ strings */
export function useLayoutBreakpoints() {
  const isPhone = useMediaQuery(MQ.phone);
  const isBelowLaptop = useMediaQuery(MQ.belowLaptop);
  const isTabletUp = useMediaQuery(MQ.tabletUp);
  const isLaptopUp = useMediaQuery(MQ.laptopUp);
  const isLaptopLUp = useMediaQuery(MQ.laptopLUp);
  const is4KUp = useMediaQuery(MQ.fourKUp);
  return {
    isPhone,
    isBelowLaptop,
    isTabletUp,
    isLaptopUp,
    isLaptopLUp,
    is4KUp,
  };
}
