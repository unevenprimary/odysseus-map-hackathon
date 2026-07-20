---
name: verify-interface
description: Required automated and browser checks for UI work.
triggers: [verify, QA, responsive, visual, interaction]
edges:
  - target: context/conventions.md
    condition: for the complete project checklist
  - target: ROUTER.md
    condition: when verification changes known project state
last_updated: 2026-07-20
---

# Verify the interface

## Steps

1. Run `npm test`.
2. Run `npm run lint`.
3. Run `npm run build`.
4. Load a clean desktop tab at 1440×900 and compare against `DESIGN.md`.
5. Check Next, Previous, Why here, timeline selection, About, deep link, and a late stop with arrows.
6. Load 390×844 and confirm no horizontal overflow, no automatic vertical jump, story visibility, and usable navigation.
7. Confirm a clean browser console has no warnings or errors.

## Debug

- Empty map: inspect PMTiles URL, range response, and CORS.
- Story missing on mobile: inspect explicit grid row placement.
- Page jumps on load: ensure timeline auto-centering changes `scrollLeft` only.
- Active timeline offscreen: calculate from the list-item offset, not the button’s local offset.
