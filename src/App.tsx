import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { WarpProvider } from "./context/WarpContext";
import { SoundProvider, useSound } from "./context/SoundContext";
import { IntroLoader } from "./components/IntroLoader";
import { WelcomeGate } from "./components/WelcomeGate";
import { VisitorOnboarding } from "./components/VisitorOnboarding";
import { AmbientCanvas } from "./components/AmbientCanvas";
import { CustomCursor } from "./components/CustomCursor";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { Work } from "./components/Work";
import { About } from "./components/About";
import { Lab } from "./components/Lab";
import { VisitorGallery } from "./components/VisitorGallery";
import { Experience } from "./components/Experience";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { HiringSnapshot } from "./components/HiringSnapshot";
import { WarpControls } from "./components/WarpControls";
import { SoundToggle } from "./components/SoundToggle";
import { BreakpointSync } from "./components/BreakpointSync";
import { VolumeGlitchSync } from "./components/VolumeGlitchSync";
import { useLenis } from "./hooks/useLenis";
import { useMediaQuery } from "./hooks/useMediaQuery";
import { useHoverSound } from "./hooks/useHoverSound";
import {
  ensureGuestCard,
  hasCustomCard,
  needsCardOnboarding,
} from "./lib/visitorStore";
import { getSoundPref } from "./lib/soundPrefs";
import { isHireLink, onOpenHiringSnapshot } from "./lib/hiring";
import { LAYOUT } from "./lib/breakpoints";
import "./styles/warp-text.css";
import "./styles/volume-glitch.css";
import "./components/Hero.css";

// Without a site key visitors must connect their own AI account to ask anything, so production leaves the chat out.
const PortfolioChat =
  import.meta.env.DEV || import.meta.env.VITE_TENSORPASS_SITE_KEY
    ? lazy(() => import("./chat/PortfolioChat"))
    : null;

type AppPhase = "loading" | "welcome" | "onboarding" | "portfolio";

function PortfolioInner() {
  const returning = hasCustomCard();
  // A #hire link (e.g. from a job application) skips the intro and opens the snapshot.
  const [hireLink] = useState(isHireLink);
  const [phase, setPhase] = useState<AppPhase>(() =>
    hireLink ? "portfolio" : "loading"
  );
  const [snapshotOpen, setSnapshotOpen] = useState(hireLink);
  const closeSnapshot = useCallback(() => setSnapshotOpen(false), []);
  const { applyPref, setEnabled } = useSound();
  const belowLaptop = useMediaQuery(LAYOUT.belowLaptop);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const inPortfolio = phase === "portfolio";
  const useSmoothScroll = inPortfolio && !belowLaptop && !reducedMotion;
  useLenis(useSmoothScroll);
  useHoverSound(inPortfolio);

  useEffect(() => {
    document.documentElement.classList.toggle(
      "native-scroll",
      inPortfolio && belowLaptop
    );
    return () => document.documentElement.classList.remove("native-scroll");
  }, [inPortfolio, belowLaptop]);

  const restoreSoundPref = useCallback(() => {
    const pref = getSoundPref();
    if (pref) applyPref(pref);
    else setEnabled(false);
  }, [applyPref, setEnabled]);

  const enterPortfolio = useCallback(() => {
    restoreSoundPref();
    setPhase("portfolio");
  }, [restoreSoundPref]);

  const finishLoading = useCallback(() => {
    setPhase("welcome");
  }, []);

  useEffect(() => {
    if (!hireLink) return;
    ensureGuestCard();
    restoreSoundPref();
  }, [hireLink, restoreSoundPref]);

  useEffect(() => onOpenHiringSnapshot(() => setSnapshotOpen(true)), []);

  useEffect(() => {
    const openOnboarding = () => {
      if (!needsCardOnboarding()) return;
      setPhase("onboarding");
    };
    window.addEventListener("portfolio:open-onboarding", openOnboarding);
    return () =>
      window.removeEventListener("portfolio:open-onboarding", openOnboarding);
  }, []);

  const handleExplore = () => {
    if (hasCustomCard()) {
      enterPortfolio();
      return;
    }
    setPhase("onboarding");
  };

  const handleSkipIntro = () => {
    if (hasCustomCard()) {
      enterPortfolio();
      return;
    }
    ensureGuestCard();
    enterPortfolio();
  };

  const handleHire = () => {
    if (!hasCustomCard()) ensureGuestCard();
    enterPortfolio();
    setSnapshotOpen(true);
  };

  const handleSkipOnboarding = () => {
    ensureGuestCard();
    enterPortfolio();
  };

  return (
    <>
      <BreakpointSync />
      <VolumeGlitchSync active={inPortfolio} />
      <CustomCursor />
      <AmbientCanvas />
      <div className="grain" aria-hidden />

      <AnimatePresence mode="wait">
        {phase === "loading" && (
          <IntroLoader
            key="loader"
            returning={returning}
            onComplete={finishLoading}
          />
        )}
        {phase === "welcome" && (
          <WelcomeGate
            key="welcome"
            returning={hasCustomCard()}
            onExplore={handleExplore}
            onSkip={hasCustomCard() ? undefined : handleSkipIntro}
            onHire={handleHire}
          />
        )}
        {phase === "onboarding" && (
          <VisitorOnboarding
            key="onboard"
            onComplete={enterPortfolio}
            onSkip={handleSkipOnboarding}
          />
        )}
      </AnimatePresence>

      {inPortfolio && (
        <>
          <div className="page">
            <Navigation />
            <main className="page__content">
              <Hero />
              <Work />
              <About />
              <Lab />
              <VisitorGallery />
              <Experience />
              <Contact />
            </main>
            <Footer />
          </div>
          <SoundToggle />
          <WarpControls />
          <HiringSnapshot open={snapshotOpen} onClose={closeSnapshot} />
          {PortfolioChat && (
            <Suspense fallback={null}>
              <PortfolioChat />
            </Suspense>
          )}
        </>
      )}
    </>
  );
}

function Portfolio() {
  return <PortfolioInner />;
}

function App() {
  return (
    <SoundProvider>
      <WarpProvider>
        <Portfolio />
      </WarpProvider>
    </SoundProvider>
  );
}

export default App;
