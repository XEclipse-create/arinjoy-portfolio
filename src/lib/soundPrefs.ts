const SOUND_PREF_KEY = "portfolio-sound-pref";

export type SoundPref = "on" | "off";

export function getSoundPref(): SoundPref | null {
  const v = localStorage.getItem(SOUND_PREF_KEY);
  return v === "on" || v === "off" ? v : null;
}

export function setSoundPref(pref: SoundPref) {
  localStorage.setItem(SOUND_PREF_KEY, pref);
}

export function soundPrefToEnabled(pref: SoundPref): boolean {
  return pref === "on";
}
