/**
 * Generates the background music loops in public/audio:
 *
 * - relaxing.wav         Desktop: soft sine pads and arpeggio (C → Am → F → G).
 * - relaxing-mobile.wav  Phones: the same piece with overtones added and the
 *                        arpeggio an octave up, normalised to full level. Phone
 *                        speakers barely reproduce the 175–523 Hz fundamentals,
 *                        so the overtones carry the music there.
 */
import { writeFileSync, unlinkSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "audio");

/**
 * Renders `sampleAt` into a mono 16-bit WAV.
 * With `peak`, the whole loop is scaled so its loudest sample hits that level.
 */
function writeWav(filepath, sampleAt, duration, { sampleRate = 44100, peak } = {}) {
  const numSamples = Math.floor(sampleRate * duration);
  const samples = new Float32Array(numSamples);
  let max = 0;
  for (let i = 0; i < numSamples; i++) {
    const v = sampleAt(i / sampleRate);
    samples[i] = v;
    max = Math.max(max, Math.abs(v));
  }
  const scale = peak && max > 0 ? peak / max : 1;

  const dataSize = numSamples * 2;
  const buffer = Buffer.alloc(44 + dataSize);
  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write("WAVE", 8);
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(1, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write("data", 36);
  buffer.writeUInt32LE(dataSize, 40);
  for (let i = 0; i < numSamples; i++) {
    const s = Math.max(-32768, Math.min(32767, Math.floor(samples[i] * scale * 32767)));
    buffer.writeInt16LE(s, 44 + i * 2);
  }
  writeFileSync(filepath, buffer);
  console.log(`Wrote ${filepath} (${(buffer.length / 1024 / 1024).toFixed(2)} MB)`);
}

function smoothStep(t, edge0, edge1) {
  const x = Math.max(0, Math.min(1, (t - edge0) / (edge1 - edge0)));
  return x * x * (3 - 2 * x);
}

const duration = 48;
const chords = [
  { name: "C", notes: [261.63, 329.63, 392, 523.25] },
  { name: "Am", notes: [220, 261.63, 329.63, 440] },
  { name: "F", notes: [174.61, 220, 261.63, 349.23] },
  { name: "G", notes: [196, 246.94, 293.66, 392] },
];
const chordLen = duration / chords.length;
const arpRate = 1.8;

/** A pure sine: the desktop timbre. */
const pureVoice = (f, t) => Math.sin(2 * Math.PI * f * t);

/** Fundamental plus 2nd–4th overtones, which phone speakers can play. */
const richVoice = (f, t) =>
  Math.sin(2 * Math.PI * f * t) * 0.5 +
  Math.sin(2 * Math.PI * 2 * f * t) * 0.45 +
  Math.sin(2 * Math.PI * 3 * f * t) * 0.25 +
  Math.sin(2 * Math.PI * 4 * f * t) * 0.12;

function makePiece(voice, arpOctave) {
  return (t) => {
    const fadeIn = smoothStep(t, 0, 4);
    const fadeOut = smoothStep(duration - t, 0, 6);
    const master = fadeIn * fadeOut;

    const ci = Math.min(chords.length - 1, Math.floor(t / chordLen));
    const chord = chords[ci];
    const local = t - ci * chordLen;
    const chordFade = smoothStep(local, 0, 1.5) * smoothStep(chordLen - local, 0, 2);

    let v = 0;

    chord.notes.forEach((f, i) => {
      const detune = 1 + i * 0.0008;
      v += voice(f * detune, t) * (0.045 - i * 0.008) * chordFade;
    });

    const arpIdx = Math.floor(local / arpRate) % chord.notes.length;
    const noteT = local % arpRate;
    const pluck = Math.exp(-noteT * 2.8) * smoothStep(noteT, 0, 0.05);
    const arpFreq = chord.notes[arpIdx] * arpOctave;
    v += voice(arpFreq, t) * 0.035 * pluck * chordFade;

    const shimmer = Math.sin(2 * Math.PI * 2.5 * t) * 0.006;
    v += shimmer * chordFade;

    const air = (Math.random() * 2 - 1) * 0.004;
    return (v + air) * master * 0.65;
  };
}

writeWav(join(outDir, "relaxing.wav"), makePiece(pureVoice, 1), duration);

// 22.05 kHz is plenty for content under ~4 kHz and halves the download.
writeWav(join(outDir, "relaxing-mobile.wav"), makePiece(richVoice, 2), duration, {
  sampleRate: 22050,
  peak: 0.89,
});

const oldBeat = join(outDir, "beat.wav");
if (existsSync(oldBeat)) {
  unlinkSync(oldBeat);
  console.log("Removed beat.wav");
}
