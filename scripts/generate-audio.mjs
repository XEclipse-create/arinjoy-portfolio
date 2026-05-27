/**
 * Generates public/audio/relaxing.wav — calm melodic loop.
 */
import { writeFileSync, mkdirSync, unlinkSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "audio");

function writeWav(filepath, sampleAt, duration, sampleRate = 44100) {
  const numSamples = Math.floor(sampleRate * duration);
  const pcm = new Int16Array(numSamples);
  for (let i = 0; i < numSamples; i++) {
    pcm[i] = Math.max(
      -32768,
      Math.min(32767, Math.floor(sampleAt(i / sampleRate) * 32767))
    );
  }
  const dataSize = pcm.length * 2;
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
  for (let i = 0; i < pcm.length; i++) {
    buffer.writeInt16LE(pcm[i], 44 + i * 2);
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

writeWav(join(outDir, "relaxing.wav"), (t) => {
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
    v += Math.sin(2 * Math.PI * f * detune * t) * (0.045 - i * 0.008) * chordFade;
  });

  const arpIdx = Math.floor(local / arpRate) % chord.notes.length;
  const noteT = local % arpRate;
  const pluck = Math.exp(-noteT * 2.8) * smoothStep(noteT, 0, 0.05);
  const arpFreq = chord.notes[arpIdx];
  v += Math.sin(2 * Math.PI * arpFreq * t) * 0.035 * pluck * chordFade;

  const shimmer = Math.sin(2 * Math.PI * 2.5 * t) * 0.006;
  v += shimmer * chordFade;

  const air = (Math.random() * 2 - 1) * 0.004;
  return (v + air) * master * 0.65;
}, duration);

const oldBeat = join(outDir, "beat.wav");
if (existsSync(oldBeat)) {
  unlinkSync(oldBeat);
  console.log("Removed beat.wav");
}
