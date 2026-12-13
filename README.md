# Portfolio

A dark, interactive personal portfolio inspired by award-winning sites on [Awwwards](https://www.awwwards.com/websites/) — editorial typography, scroll-driven horizontal work, particle ambient field, and cinematic motion.

## Features

- **Cinematic loader** — Percentage wipe with name reveal
- **Particle canvas** — Mouse-reactive network background (Sidewave / AIR-style ambience)
- **Hero** — Full-viewport split serif typography with scroll parallax
- **Horizontal work** — Pinned section; vertical scroll drives project track
- **Accordion experience** — HERE timeline, education, skills, CV download
- **Smooth scroll** — Lenis + Framer Motion
- **Custom cursor** — Blend-mode ring with hover labels

## Quick start

```bash
cd portfolio
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Customize

Edit **`src/data/site.ts`** for name, email, location, quote, GitHub, and the "open to" line shown in the hero and hiring snapshot.

Link recruiters to **`/#hire`** to skip the intro and open the hiring snapshot directly.

Edit **`src/data/projects.ts`** for selected work (company work streams, each with an impact line and a case study).

Edit **`src/data/resume.ts`** for experience, education, and skills.

Place your CV at **`public/Arinjoy_Banerjee_Resume.pdf`** for the download link; the file name is what visitors save it as.

## Build

```bash
npm run build
npm run preview
```

Deploy the `dist/` folder to Vercel, Netlify, or any static host.
