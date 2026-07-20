---
name: agents
description: Project identity, non-negotiables, commands, and scaffold navigation.
last_updated: 2026-07-20
---

# Odysseus Map

## What This Is
An interactive, source-aware MapLibre journey through the seventeen major episodes of Odysseus’ voyage home.

## Non-Negotiables
- Keep POI and story data custom-hosted and cite every story.
- GeoJSON coordinates are always `[longitude, latitude]`.
- Label uncertain geography as traditional or proposed.
- Preserve MapLibre + PMTiles and visible OpenStreetMap attribution.
- Verify desktop, mobile, keyboard, build, lint, and tests after UI changes.

## Commands
- Dev: `npm run dev`
- Test: `npm test`
- Lint: `npm run lint`
- Build: `npm run build`
- Drift: `mex check`

## Navigation
Read `ROUTER.md`, then load the context and pattern for the task.
