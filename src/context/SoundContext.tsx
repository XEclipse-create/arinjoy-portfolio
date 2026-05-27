import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { soundEngine } from "../audio/soundEngine";
import {
  getSoundPref,
  setSoundPref,
  soundPrefToEnabled,
  type SoundPref,
} from "../lib/soundPrefs";

type SoundContextValue = {
  enabled: boolean;
  pref: SoundPref | null;
  setEnabled: (v: boolean) => void;
  applyPref: (pref: SoundPref) => void;
  toggle: () => void;
  playHover: () => void;
  playHoverLink: () => void;
  playClick: () => void;
  playEnter: () => void;
  playSection: () => void;
  playToggle: () => void;
  playStar: () => void;
  playGlitch: () => void;
};

const SoundContext = createContext<SoundContextValue | null>(null);

export function SoundProvider({ children }: { children: ReactNode }) {
  const [pref, setPrefState] = useState<SoundPref | null>(() => getSoundPref());
  const [enabled, setEnabledState] = useState(() => {
    const p = getSoundPref();
    return p ? soundPrefToEnabled(p) : false;
  });

  const setEnabled = useCallback((v: boolean) => {
    setEnabledState(v);
    soundEngine.setEnabled(v);
    const next: SoundPref = v ? "on" : "off";
    setPrefState(next);
    setSoundPref(next);
  }, []);

  const applyPref = useCallback((next: SoundPref) => {
    setPrefState(next);
    setSoundPref(next);
    const on = soundPrefToEnabled(next);
    setEnabledState(on);
    soundEngine.setEnabled(on);
    if (on) soundEngine.playEnter();
  }, []);

  const toggle = useCallback(() => {
    setEnabledState((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      if (next) soundEngine.playToggle();
      return next;
    });
  }, []);

  useEffect(() => {
    soundEngine.setEnabled(enabled);
  }, [enabled]);

  const playHover = useCallback(() => soundEngine.playHover(), []);
  const playHoverLink = useCallback(() => soundEngine.playHoverLink(), []);
  const playClick = useCallback(() => soundEngine.playClick(), []);
  const playEnter = useCallback(() => soundEngine.playEnter(), []);
  const playSection = useCallback(() => soundEngine.playSection(), []);
  const playToggle = useCallback(() => soundEngine.playToggle(), []);
  const playStar = useCallback(() => soundEngine.playStar(), []);
  const playGlitch = useCallback(() => soundEngine.playGlitch(), []);

  const value = useMemo(
    () => ({
      enabled,
      pref,
      setEnabled,
      applyPref,
      toggle,
      playHover,
      playHoverLink,
      playClick,
      playEnter,
      playSection,
      playToggle,
      playStar,
      playGlitch,
    }),
    [
      enabled,
      pref,
      setEnabled,
      applyPref,
      toggle,
      playHover,
      playHoverLink,
      playClick,
      playEnter,
      playSection,
      playToggle,
      playStar,
      playGlitch,
    ]
  );

  return (
    <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
  );
}

export function useSound() {
  const ctx = useContext(SoundContext);
  if (!ctx) throw new Error("useSound must be used within SoundProvider");
  return ctx;
}
