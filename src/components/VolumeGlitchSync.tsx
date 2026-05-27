import { useMobileVolumeGlitch } from "../hooks/useMobileVolumeGlitch";

/** Triggers UI glitch when hardware volume changes on mobile/tablet (sound on). */
export function VolumeGlitchSync({ active }: { active: boolean }) {
  useMobileVolumeGlitch(active);
  return null;
}
