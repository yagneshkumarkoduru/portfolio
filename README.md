# Yagnesh Kumar Koduru — research portfolio

Source for [yagneshkumarkoduru.vercel.app](https://yagneshkumarkoduru.vercel.app/), a portfolio of independent research in embedded systems, neuromorphic hardware and safety-critical control.

The site is designed as an instrument datasheet: each of the eleven projects has a problem statement, approach, a results table, what did not work, and what the work does not show yet. Every result carries one of four evidence labels:

| Label | Meaning |
| --- | --- |
| Measured | Run on real data, a GPU, a QPU or open-source CAD tools |
| Simulation | Physics or cost model; not hardware |
| Model | Analytical, op-count or synthesis estimate |
| Synthetic | Synthetic benchmark data |

## Where the claims live

All copy, numbers, evidence labels and source paths come from one file: [`src/data/content.ts`](src/data/content.ts). Pages only render that data (plus counts derived from it in `src/lib/derived.ts`). To change a claim, change it there and nowhere else.

## Stack

- Vite 8, React 19, TypeScript, React Router 7 (routes are code-split with `React.lazy`)
- Plain CSS with custom properties for light and dark themes (`src/styles.css`)
- Self-hosted fonts via Fontsource: Geist, Geist Mono, Fraunces
- No animation or UI libraries. The home-page oscilloscope is a small canvas component (`src/components/SignalScope.tsx`) that pauses off-screen and draws a single static frame under `prefers-reduced-motion`
- Deployed on Vercel; `vercel.json` sets a strict Content Security Policy, the SPA rewrite and the `/record` and `/resume` redirects

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/work` | Project index with domain and evidence filters (`?domain=` and `?evidence=` are shareable) |
| `/work/:id` | Project datasheet |
| `/about` | Background, focus areas, timeline, toolkit, principles |
| `/contact` | Email, WhatsApp, LinkedIn, GitHub |

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check and build to dist/
npm run preview    # serve the production build
```

Requires Node 20 or newer.

## License

The **source code** in this repository (TypeScript, CSS, HTML, configuration
and build scripts) is released under the [MIT License](LICENSE).

The MIT License does **not** cover the following, which remain
**Copyright (c) 2026 Yagnesh Kumar Koduru, all rights reserved**:

- the portrait photograph (`public/yagnesh-koduru.webp`) and the social
  preview image (`public/og-image.png`);
- the written content of the site: project descriptions, results text,
  biography and other copy, including the text held in `src/data/content.ts`.

You may fork the code to build your own site, but please replace the portrait
and the written content with your own. Fonts and npm dependencies keep their
own licenses.

See [CONTRIBUTING.md](CONTRIBUTING.md) to contribute and
[SECURITY.md](SECURITY.md) to report a vulnerability.
