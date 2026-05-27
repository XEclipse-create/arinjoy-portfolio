import { useBreakpointAttribute } from "../hooks/useBreakpoint";

/** Syncs active DevTools tier to `html[data-bp]` for CSS targeting */
export function BreakpointSync() {
  useBreakpointAttribute();
  return null;
}
