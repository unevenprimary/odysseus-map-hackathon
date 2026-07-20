---
name: conventions
description: Naming, structure, required patterns, and verification.
triggers: [convention, pattern, naming, style, review]
edges:
  - target: context/architecture.md
    condition: when code placement depends on data or component flow
  - target: patterns/add-journey-stop.md
    condition: when editing journey data
  - target: patterns/verify-interface.md
    condition: before finishing UI work
last_updated: 2026-07-20
---

# Conventions

## Naming

- React components and files use PascalCase; helpers and libraries use kebab-case filenames and camelCase exports.
- Stop IDs are stable kebab-case slugs and become URL values.
- MapLibre source/layer IDs are stable kebab-case strings.
- GeoJSON coordinate tuples are `[longitude, latitude]`.

## Structure

- Canonical editable content lives in `public/data/odyssey-stops.geojson`.
- Route topology lives separately in `public/data/odyssey-route.geojson`.
- Map styling lives in `src/lib/map-style.ts`; map lifecycle stays in `MapCanvas`.
- Shared selection state stays in `App`, not duplicated inside map or timeline components.
- Visual tokens and responsive behavior stay in `src/index.css` and `DESIGN.md`.

## Patterns

- Validate fetched GeoJSON before rendering; display a user-facing error on failure.
- Every stop includes a primary-text source, book reference, duration label, and confidence level.
- Active-stop changes update URL, map filters, story, and timeline from one callback.
- Respect `prefers-reduced-motion` for map and timeline transitions.

## Verify Checklist

- [ ] POI data validates, has unique orders/IDs, and uses valid coordinate ranges.
- [ ] Completed/future route filters and arrow direction remain correct.
- [ ] Location language preserves uncertainty and every story has a source.
- [ ] Map attribution remains visible.
- [ ] No horizontal overflow at 390 px and desktop layout fits one viewport.
- [ ] Next, Previous, timeline, tabs, About drawer, deep link, and arrows work.
- [ ] `npm test`, `npm run lint`, and `npm run build` pass.
- [ ] Browser console has no warnings or errors on a clean load.
