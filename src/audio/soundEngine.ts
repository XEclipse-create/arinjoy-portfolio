type OscType = OscillatorType;

const DESKTOP_MUSIC_URLS = ["/audio/relaxing.wav", "/audio/relaxing.mp3"];
/** Same loop with overtones and full level: phone speakers can't play its low fundamentals. */
const PHONE_MUSIC_URLS = ["/audio/relaxing-mobile.wav", ...DESKTOP_MUSIC_URLS];

/** Touch-only devices, which play through small speakers. */
function isPhone(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(hover: none) and (pointer: coarse)").matches === true
  );
}

type OutputProfile = {
  musicUrls: string[];
  /** Level of the music file. Applied in the graph, since iOS ignores element volume. */
  fileGain: number;
  sfxGain: number;
  proceduralGain: number;
  /** Scales what the volume-glitch monitor hears, so it reacts as it does on desktop. */
  meterGain: number;
  /** Adds a limiter so the louder phone mix can't clip. */
  limit: boolean;
};

const DESKTOP_PROFILE: OutputProfile = {
  musicUrls: DESKTOP_MUSIC_URLS,
  fileGain: 0.38,
  sfxGain: 1,
  proceduralGain: 0.75,
  meterGain: 1,
  limit: false,
};

const PHONE_PROFILE: OutputProfile = {
  musicUrls: PHONE_MUSIC_URLS,
  fileGain: 0.9,
  sfxGain: 8,
  proceduralGain: 6,
  meterGain: 0.05,
  limit: true,
};

const PENTATONIC = [392, 440, 523.25, 587.33, 659.25];
const PENTATONIC_HIGH = [523.25, 587.33, 659.25, 783.99, 880];

const FALLBACK_CHORDS = [
  [261.63, 329.63, 392],
  [220, 261.63, 329.63],
  [174.61, 220, 261.63],
  [196, 246.94, 293.66],
];

class SoundEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private fileGain: GainNode | null = null;
  private profile: OutputProfile = DESKTOP_PROFILE;
  private sfxGain: GainNode | null = null;
  private musicEl: HTMLAudioElement | null = null;
  private chordInterval: ReturnType<typeof setInterval> | null = null;
  private enabled = false;
  private lastHover = 0;
  private lastWarp = 0;
  private musicMode: "file" | "procedural" | "none" = "none";
  private hoverNote = 0;
  private outputAnalyser: AnalyserNode | null = null;
  private musicElementSource: MediaElementAudioSourceNode | null = null;
  private volumeMonitorRaf: number | null = null;
  private volumeBaseline = 0;
  private lastVolumeGlitchAt = 0;
  private onVolumeButton?: () => void;
  private onMusicVolumeChange?: () => void;

  private ensureCtx(): AudioContext | null {
    try {
      if (!this.ctx) {
        const ctx = new AudioContext();
        this.ctx = ctx;
        this.profile = isPhone() ? PHONE_PROFILE : DESKTOP_PROFILE;

        // Unity gain matches the old output: 0.5 sent to the speakers twice.
        this.master = ctx.createGain();
        this.master.gain.value = 1;
        if (this.profile.limit) {
          const limiter = ctx.createDynamicsCompressor();
          limiter.threshold.value = -6;
          limiter.knee.value = 3;
          limiter.ratio.value = 20;
          limiter.attack.value = 0.003;
          limiter.release.value = 0.25;
          this.master.connect(limiter);
          limiter.connect(ctx.destination);
        } else {
          this.master.connect(ctx.destination);
        }

        this.musicGain = ctx.createGain();
        this.musicGain.gain.value = 0;
        this.musicGain.connect(this.master);

        this.fileGain = ctx.createGain();
        this.fileGain.gain.value = this.profile.fileGain;
        this.fileGain.connect(this.master);

        this.sfxGain = ctx.createGain();
        this.sfxGain.gain.value = this.profile.sfxGain;
        this.sfxGain.connect(this.master);

        // Metering tap. It reaches the speakers through a muted gain only so
        // every browser keeps processing it; it adds nothing to the output.
        const meter = ctx.createGain();
        meter.gain.value = this.profile.meterGain;
        this.outputAnalyser = ctx.createAnalyser();
        this.outputAnalyser.fftSize = 256;
        this.outputAnalyser.smoothingTimeConstant = 0.35;
        const mute = ctx.createGain();
        mute.gain.value = 0;
        this.master.connect(meter);
        meter.connect(this.outputAnalyser);
        this.outputAnalyser.connect(mute);
        mute.connect(ctx.destination);
      }
      if (this.ctx.state === "suspended") void this.ctx.resume();
      return this.ctx;
    } catch {
      return null;
    }
  }

  setVolumeButtonHandler(handler?: () => void) {
    this.onVolumeButton = handler;
  }

  private connectMusicElementToGraph() {
    const ctx = this.ctx;
    if (!ctx || !this.musicEl || !this.fileGain || this.musicElementSource) return;
    try {
      this.musicElementSource = ctx.createMediaElementSource(this.musicEl);
      this.musicElementSource.connect(this.fileGain);
    } catch {
      /* already routed */
    }
  }

  private bindMusicVolumeEvents() {
    if (!this.musicEl || this.onMusicVolumeChange) return;
    this.onMusicVolumeChange = () => {
      if (!this.enabled) return;
      this.onVolumeButton?.();
    };
    this.musicEl.addEventListener("volumechange", this.onMusicVolumeChange);
  }

  startVolumeMonitor() {
    if (this.volumeMonitorRaf !== null) return;
    this.ensureCtx();
    if (!this.outputAnalyser) return;

    const data = new Uint8Array(this.outputAnalyser.fftSize);
    const tick = () => {
      if (!this.enabled || !this.onVolumeButton) {
        this.volumeMonitorRaf = null;
        return;
      }

      this.outputAnalyser!.getByteTimeDomainData(data);
      let sum = 0;
      for (let i = 0; i < data.length; i++) {
        const n = (data[i] - 128) / 128;
        sum += n * n;
      }
      const rms = Math.sqrt(sum / data.length);
      const baseline = this.volumeBaseline || rms;
      const delta = Math.abs(rms - baseline);
      const now = Date.now();

      if (
        baseline > 0.02 &&
        delta > 0.07 &&
        now - this.lastVolumeGlitchAt > 450
      ) {
        this.lastVolumeGlitchAt = now;
        this.onVolumeButton();
      }

      this.volumeBaseline = baseline * 0.92 + rms * 0.08;
      this.volumeMonitorRaf = requestAnimationFrame(tick);
    };

    this.volumeBaseline = 0;
    this.volumeMonitorRaf = requestAnimationFrame(tick);
  }

  stopVolumeMonitor() {
    if (this.volumeMonitorRaf !== null) {
      cancelAnimationFrame(this.volumeMonitorRaf);
      this.volumeMonitorRaf = null;
    }
    this.volumeBaseline = 0;
  }

  setEnabled(on: boolean) {
    this.enabled = on;
    if (on) void this.startMusic();
    else {
      this.stopMusic();
      this.stopVolumeMonitor();
    }
  }

  isEnabled() {
    return this.enabled;
  }

  private tone(
    freq: number,
    duration = 0.1,
    volume = 0.06,
    type: OscType = "sine",
    attack = 0.01,
    force = false
  ) {
    if (!this.enabled && !force) return;
    const ctx = this.ensureCtx();
    if (!ctx || !this.sfxGain) return;

    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(volume * (force ? 0.35 : 1), t + attack);
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + duration + 0.05);
  }

  playHover() {
    if (!this.enabled) return;
    const now = Date.now();
    if (now - this.lastHover < 55) return;
    this.lastHover = now;
    this.hoverNote = (this.hoverNote + 1) % PENTATONIC.length;
    const note = PENTATONIC[this.hoverNote];
    this.tone(note, 0.2, 0.028, "sine", 0.03);
    setTimeout(() => this.tone(note * 2, 0.12, 0.01, "sine", 0.02), 40);
  }

  playHoverLink() {
    if (!this.enabled) return;
    const now = Date.now();
    if (now - this.lastHover < 70) return;
    this.lastHover = now;
    const note = PENTATONIC_HIGH[Math.floor(Math.random() * PENTATONIC_HIGH.length)];
    this.tone(note, 0.18, 0.022, "triangle", 0.04);
    setTimeout(() => this.tone(note * 1.5, 0.1, 0.008, "sine", 0.02), 50);
  }

  playHoverSoft() {
    if (!this.enabled) return;
    this.tone(330 + Math.random() * 20, 0.06, 0.012, "sine", 0.02);
  }

  playClick() {
    this.tone(349.23, 0.06, 0.045, "sine", 0.01, true);
    setTimeout(() => this.tone(440, 0.08, 0.03, "sine", 0.01, true), 35);
  }

  playEnter() {
    [261.63, 329.63, 392, 523.25].forEach((f, i) => {
      setTimeout(() => this.tone(f, 0.55, 0.03, "sine", 0.05), i * 200);
    });
  }

  playToggle() {
    this.tone(440, 0.12, 0.04, "sine", 0.02, true);
    setTimeout(() => this.tone(554.37, 0.15, 0.03, "sine", 0.02, true), 80);
  }

  playStar() {
    if (!this.enabled) return;
    const base = 523 + Math.random() * 180;
    this.tone(base, 0.22, 0.028, "sine", 0.06);
    setTimeout(() => this.tone(base * 1.5, 0.18, 0.02, "sine", 0.04), 70);
  }

  playGlitch() {
    this.tone(80, 0.08, 0.06, "sawtooth", 0.005, true);
    this.tone(120, 0.06, 0.04, "square", 0.005, true);
    setTimeout(() => this.tone(200 + Math.random() * 100, 0.15, 0.05, "sawtooth", 0.01, true), 60);
    setTimeout(() => this.tone(60, 0.2, 0.04, "sine", 0.02, true), 120);
  }

  playWarpShift(intensity: number) {
    if (!this.enabled) return;
    const now = Date.now();
    if (now - this.lastWarp < 90) return;
    this.lastWarp = now;
    this.tone(180 + intensity * 2, 0.12, 0.015, "sine", 0.02);
  }

  private playChord(notes: number[], duration = 10) {
    const ctx = this.ensureCtx();
    if (!ctx || !this.musicGain) return;
    const t = ctx.currentTime;
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.012 - i * 0.002, t + 1.5);
      gain.gain.linearRampToValueAtTime(0, t + duration);
      osc.connect(gain);
      gain.connect(this.musicGain!);
      osc.start(t);
      osc.stop(t + duration + 0.3);
    });
  }

  private startProceduralMusic() {
    if (this.musicMode === "procedural") return;
    this.musicMode = "procedural";
    let idx = 0;
    const play = () => {
      if (!this.enabled || this.musicMode !== "procedural") return;
      this.playChord(FALLBACK_CHORDS[idx % FALLBACK_CHORDS.length], 10);
      idx++;
    };
    play();
    this.chordInterval = setInterval(play, 10000);
    const ctx = this.ensureCtx();
    if (ctx && this.musicGain) {
      const t = ctx.currentTime;
      this.musicGain.gain.setValueAtTime(0, t);
      this.musicGain.gain.linearRampToValueAtTime(this.profile.proceduralGain, t + 2);
    }
  }

  private stopProceduralMusic() {
    if (this.chordInterval) {
      clearInterval(this.chordInterval);
      this.chordInterval = null;
    }
    if (this.musicMode === "procedural") this.musicMode = "none";
  }

  private async findMusicUrl(): Promise<string | null> {
    for (const url of this.profile.musicUrls) {
      try {
        const res = await fetch(url, { method: "HEAD" });
        const len = Number(res.headers.get("content-length") ?? 0);
        const type = res.headers.get("content-type") ?? "";
        if (res.ok && len > 1000 && (type.includes("audio") || type.includes("wav"))) {
          return url;
        }
      } catch {
        /* next */
      }
    }
    return null;
  }

  async startMusic() {
    this.ensureCtx();
    const url = await this.findMusicUrl();

    if (url) {
      if (!this.musicEl || !this.musicEl.src.endsWith(url)) {
        if (this.onMusicVolumeChange && this.musicEl) {
          this.musicEl.removeEventListener(
            "volumechange",
            this.onMusicVolumeChange
          );
          this.onMusicVolumeChange = undefined;
        }
        this.musicEl = new Audio(url);
        this.musicEl.loop = true;
        // Level is set by fileGain in the graph; iOS ignores element volume.
        this.musicEl.volume = 1;
        this.musicEl.preload = "auto";
        this.musicElementSource = null;
      }

      this.connectMusicElementToGraph();
      // Without Web Audio the element plays directly, so set its level there.
      if (!this.musicElementSource) this.musicEl.volume = this.profile.fileGain;
      this.bindMusicVolumeEvents();

      try {
        await this.musicEl.play();
        this.musicMode = "file";
        this.stopProceduralMusic();
        if (this.onVolumeButton) this.startVolumeMonitor();
        return;
      } catch {
        /* fall through */
      }
    }

    this.startProceduralMusic();
    if (this.onVolumeButton) this.startVolumeMonitor();
  }

  stopMusic() {
    if (this.musicEl) {
      this.musicEl.pause();
      this.musicEl.currentTime = 0;
    }
    this.stopProceduralMusic();
    if (this.ctx && this.musicGain) {
      const t = this.ctx.currentTime;
      this.musicGain.gain.linearRampToValueAtTime(0, t + 0.8);
    }
    this.musicMode = "none";
  }
}

export const soundEngine = new SoundEngine();
