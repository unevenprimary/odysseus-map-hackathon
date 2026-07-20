---
name: add-journey-stop
description: Safely add or edit a journey stop and its map route.
triggers: [stop, POI, story, route, citation]
edges:
  - target: context/conventions.md
    condition: before editing data
  - target: context/architecture.md
    condition: when route order or selection flow changes
last_updated: 2026-07-20
---

# Add or edit a journey stop

## Steps

1. Edit the canonical feature in `public/data/odyssey-stops.geojson`.
2. Keep the ID stable; use `[longitude, latitude]`.
3. Supply order, names, summary, story, caveat, book reference, duration, confidence, and HTTPS source.
4. Add or adjust ordered segments in `public/data/odyssey-route.geojson`.
5. Confirm revisits and failed approaches use explicit segment status.
6. Run tests, lint, build, and browser verification.

## Gotchas

- Stop order drives route filters and timeline progress.
- A plausible modern place is still `traditional` or `speculative` unless Homer names an identifiable landmark.
- Do not copy prose or artwork from the reference map.

## Verify

- [ ] IDs and orders remain unique.
- [ ] Coordinates are valid and appear in the correct hemisphere.
- [ ] Marker, timeline, URL, story, and route state synchronize.
- [ ] Source and location caveat are visible.
