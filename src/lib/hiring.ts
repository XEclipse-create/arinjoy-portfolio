/** Link fragment that skips the intro and opens the hiring snapshot, e.g. for job applications. */
export const HIRE_HASH = "#hire";

const OPEN_SNAPSHOT = "portfolio:open-snapshot";
const OPEN_CASE = "portfolio:open-case";

export function isHireLink(): boolean {
  return typeof window !== "undefined" && window.location.hash === HIRE_HASH;
}

export function openHiringSnapshot() {
  window.dispatchEvent(new Event(OPEN_SNAPSHOT));
}

export function onOpenHiringSnapshot(handler: () => void) {
  window.addEventListener(OPEN_SNAPSHOT, handler);
  return () => window.removeEventListener(OPEN_SNAPSHOT, handler);
}

/** Opens the case study for a work card by its id. */
export function openCaseStudy(id: string) {
  window.dispatchEvent(new CustomEvent<string>(OPEN_CASE, { detail: id }));
}

export function onOpenCaseStudy(handler: (id: string) => void) {
  const listener = (e: Event) => handler((e as CustomEvent<string>).detail);
  window.addEventListener(OPEN_CASE, listener);
  return () => window.removeEventListener(OPEN_CASE, listener);
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
