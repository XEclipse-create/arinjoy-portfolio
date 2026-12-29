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

## Chat

The "Ask about Arinjoy" button opens an [AI Connect](https://github.com/tensorpass/aiconnect) chat. It answers from a read-only MCP server at `/api/mcp`, which serves the data in `src/data`, so edits there reach the chat too.

- **`server/mcp.ts`** defines the tools. `npm run dev` and `npm run preview` serve them, and `api/mcp.ts` serves them on Vercel.
- **`src/chat/`** holds the chat, its instructions and its theme.
- Copy `.env.example` to `.env.local` and set `VITE_TENSORPASS_SITE_KEY`, and set it in the host's environment too. A production build without the key leaves the chat out.
- `npm test` runs the chat's MCP client against the server.

## Build

```bash
npm run build
npm run preview
```

Deploy to Vercel, which also runs `api/mcp.ts`. Another static host can serve `dist/`, but the chat needs something there to answer `/api/mcp`.
