---
name: decisions
description: Active architectural and editorial choices with rationale.
triggers: [why, decision, alternative, chosen]
edges:
  - target: context/architecture.md
    condition: when a choice affects system flow
  - target: context/stack.md
    condition: when a choice affects dependencies
  - target: context/conventions.md
    condition: when a choice creates a coding rule
last_updated: 2026-07-20
---

# Decisions

## Use a same-origin PMTiles basemap
**Date:** 2026-07-20  
**Status:** Active  
**Decision:** Bundle a zoom-8 Mediterranean Protomaps extract under `public/maps/`.  
**Reasoning:** Direct daily-build requests lacked browser CORS headers; same-origin PMTiles is reliable, keyless, portable, and matches the requested architecture.  
**Alternatives considered:** Remote daily archive, ZXY provider, raster tiles.  
**Consequences:** Repository gains about 30 MB and street-detail zooms are out of scope.

## Keep POIs and stories as static app-hosted GeoJSON
**Date:** 2026-07-20  
**Status:** Active  
**Decision:** Store the complete stop narrative in one validated GeoJSON collection.  
**Reasoning:** The content is curated, small, versionable, and needs no backend.  
**Alternatives considered:** CMS, database, remote feature API.  
**Consequences:** Content changes ship with the app and remain reviewable in Git.

## Present one route with visible uncertainty
**Date:** 2026-07-20  
**Status:** Active  
**Decision:** Guide visitors through one western-Mediterranean route while labeling each location anchored, traditional, or proposed.  
**Reasoning:** A single narrative is understandable, but false certainty would misrepresent Homeric geography.  
**Alternatives considered:** Multiple route theories in v1, unlabeled definitive map.  
**Consequences:** Alternative theories remain future work; each story card carries editorial caveats.

## Use a black-figure pottery design system
**Date:** 2026-07-20  
**Status:** Active  
**Decision:** Use ink, clay, terracotta, parchment, Greek-key ornament, and original silhouette vignettes.  
**Reasoning:** It matches the approved references and keeps the application culturally legible without copying reference art.  
**Alternatives considered:** Dark modern dashboard, parchment atlas.  
**Consequences:** UI primitives are flat and restrained; visual changes must follow `DESIGN.md`.
