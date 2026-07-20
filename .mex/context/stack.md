---
name: stack
description: Runtime, libraries, and deliberate exclusions.
triggers: [library, package, dependency, technology]
edges:
  - target: context/decisions.md
    condition: when the reason for a choice matters
  - target: context/conventions.md
    condition: when applying a library in code
  - target: patterns/map-and-pmtiles.md
    condition: when changing MapLibre, PMTiles, or the basemap
last_updated: 2026-07-20
---

# Stack

## Core Technologies

- Node.js 22+ and npm
- React 19 with TypeScript
- Vite 8
- Tailwind CSS 4

## Key Libraries

- **maplibre-gl 5** — WebGL map, GeoJSON layers, camera, and interaction.
- **PMTiles 4** — range-based reading of the same-origin vector archive.
- **@protomaps/basemaps 5** — Protomaps schema-aware MapLibre layer generation.
- **@heroui/react 3** — accessible buttons, tabs, chips, and drawer.
- **Vitest 4** — data and style-contract tests.
- **@fontsource/cormorant-garamond** — self-hosted display type.
- **@fontsource/source-sans-3** — self-hosted interface and Greek type.

## Deliberately Not Used

- No Google Maps, Mapbox token, Leaflet, raster tile API, or hosted POI service.
- No Redux; the active journey state is small and remains in `App`.
- No backend, CMS, database, or runtime Homer-text scraping.

## Version Constraints

HeroUI v3 requires React 19 and Tailwind CSS v4. The bundled Protomaps archive uses the current v4 basemap schema and is capped at zoom 8.
