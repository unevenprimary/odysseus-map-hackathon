---
name: map-and-pmtiles
description: Change MapLibre styling, layers, or the bundled PMTiles archive.
triggers: [MapLibre, PMTiles, basemap, layer, cartography]
edges:
  - target: context/stack.md
    condition: when APIs or versions matter
  - target: context/setup.md
    condition: when refreshing or serving the archive
  - target: patterns/verify-interface.md
    condition: after any visual map change
last_updated: 2026-07-20
---

# Map and PMTiles changes

## Steps

1. Keep protocol registration singleton-scoped.
2. Change palette and label visibility in `src/lib/map-style.ts`.
3. Keep custom route and stop layers in `MapCanvas`.
4. For a new archive, extract the same or wider bounds and document source date, CLI version, zoom, size, and ODbL attribution.
5. Serve the archive same-origin or verify range requests and CORS on the remote host.

## Gotchas

- A successful `curl` does not prove browser CORS.
- Protomaps font-stack names must exist at the configured glyph host.
- GitHub rejects individual files over 100 MB; keep the regional archive compact.
- Arrow images point right before MapLibre aligns them to line direction.

## Verify

- [ ] Land/sea palette, labels, route, arrows, markers, and attribution render.
- [ ] Completed and future filters update at early and late stops.
- [ ] A clean browser tab has no map warnings.
- [ ] `npm test` validates the PMTiles source contract.
