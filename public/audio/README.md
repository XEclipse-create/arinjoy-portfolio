# Background music

**`relaxing.wav`**: 48 s calm loop with soft pads and gentle arpeggios (C → Am → F → G). Played on laptops and desktops.

**`relaxing-mobile.wav`**: the same loop for phones, with overtones added, the arpeggio an octave up, and normalised to full level. Phone speakers barely reproduce the low fundamentals of the desktop version, so it sounded faint there. The sound engine picks this file on touch-only devices and adds a limiter.

Regenerate both:

```bash
npm run generate:audio
```

With **Sound on**, the track loops. Optional: replace with your own **`relaxing.mp3`**.
