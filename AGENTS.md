---
name: agents
description: Project identity, non-negotiables, commands, and mex navigation.
last_updated: 2026-07-20
---

# Odysseus Map

## What This Is
An interactive, source-aware MapLibre journey through the seventeen major episodes of Odysseus’ voyage home.

## Non-Negotiables
- Keep POI and story data custom-hosted and cite every story.
- GeoJSON coordinates are always `[longitude, latitude]`.
- Label uncertain geography as traditional or proposed; never present it as fact.
- Preserve MapLibre + PMTiles and visible OpenStreetMap attribution.
- Verify desktop, mobile, keyboard, build, lint, and tests after UI changes.

## Commands
- Dev: `npm run dev`
- Test: `npm test`
- Lint: `npm run lint`
- Build: `npm run build`
- Mex drift: `mex check`

## After Every Task
Run GROW: ground what changed, record it in `.mex/`, orient via a reusable pattern, and write the rationale to `mex log` when it matters.

## Navigation
Read `.mex/ROUTER.md` at the start of each session.
