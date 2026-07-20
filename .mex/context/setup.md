---
name: setup
description: Local setup, commands, environment, and PMTiles refresh.
triggers: [setup, install, environment, run, pmtiles]
edges:
  - target: context/stack.md
    condition: when version or dependency details matter
  - target: context/architecture.md
    condition: when setup behavior depends on runtime flow
  - target: patterns/map-and-pmtiles.md
    condition: when replacing the basemap archive
last_updated: 2026-07-20
---

# Setup

## Prerequisites

- Node.js 22+
- npm 10+
- PMTiles CLI only when refreshing the bundled basemap

## First-time Setup

1. `npm install`
2. `npm run dev`
3. Open `http://localhost:5173`
4. Run `npm test && npm run lint && npm run build` before committing

## Environment Variables

- `VITE_PMTILES_URL` (optional) — replaces the bundled archive; the host must support HTTP range requests and CORS.

## Common Commands

- `npm run dev` — Vite development server
- `npm test` — Vitest contract suite
- `npm run lint` — ESLint
- `npm run build` — TypeScript and production build
- `npm run preview` — serve the built app
- `mex check` — scaffold drift check

## Common Issues

**Empty basemap:** confirm `public/maps/mediterranean.pmtiles` exists and is served with range support. Remote archives also require CORS.

**Missing labels:** use a font stack actually present at the configured Protomaps glyph URL; the app uses `Noto Sans Regular`.
