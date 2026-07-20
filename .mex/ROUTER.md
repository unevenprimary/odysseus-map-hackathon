---
name: router
description: Session bootstrap, project state, routing table, and GROW contract.
edges:
  - target: context/architecture.md
    condition: when changing component flow, map integration, or state synchronization
  - target: context/stack.md
    condition: when adding or upgrading a dependency
  - target: context/conventions.md
    condition: before writing or reviewing code
  - target: context/decisions.md
    condition: when reconsidering cartography, data, or UI architecture
  - target: context/setup.md
    condition: when running, building, or refreshing PMTiles
  - target: patterns/INDEX.md
    condition: before any recurring implementation task
last_updated: 2026-07-20
---

# Session Bootstrap

Read `../AGENTS.md`, this file, `context/architecture.md`, and the relevant pattern before changing code.

## Current Project State

**Working**
- Responsive React interface with Greek black-figure visual system
- MapLibre map reading a bundled same-origin Mediterranean PMTiles archive
- Seventeen custom-hosted POIs and twenty route segments with arrows and revisit states
- Synchronized markers, timeline, story cards, deep links, tabs, keyboard navigation, and About drawer
- Unit tests, lint, production build, and desktop/mobile browser QA

**Not built**
- Alternative scholarly route layers
- Telemachus journey toggle
- Audio narration, saved progress, translations, or a CMS
- Production hosting

**Known issues**
- The bundled PMTiles archive ends at zoom 8 and is intentionally broad-region rather than street-detail.
- The initial build includes a large client bundle from MapLibre and HeroUI; code splitting is a future optimization.

## Routing Table

| Task | Load |
|---|---|
| System flow or map integration | `context/architecture.md` |
| Dependency or library work | `context/stack.md` |
| Writing or reviewing code | `context/conventions.md` |
| Understanding why | `context/decisions.md` |
| Local setup or basemap refresh | `context/setup.md` |
| Add/edit a stop | `patterns/add-journey-stop.md` |
| Change map layers or PMTiles | `patterns/map-and-pmtiles.md` |
| Verify UI | `patterns/verify-interface.md` |

## GROW

1. Ground the behavior that changed.
2. Record current reality in this router and the relevant context file.
3. Orient future work by updating or creating a pattern.
4. Write important rationale with `mex log` and bump `last_updated`.
