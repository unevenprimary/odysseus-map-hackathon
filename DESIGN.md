# Design system

## Direction

The interface behaves like an interactive black-figure pottery panel: ink-black sea, sunbaked clay land, terracotta narrative surfaces, and parchment lines. It should feel historical and illustrative without becoming an ornamental theme park.

## Tokens

| Token | Value | Use |
|---|---:|---|
| Ink | `#17110E` | Sea, header, timeline, primary actions |
| Terracotta | `#D47A42` | Story surface, selected states |
| Dark terracotta | `#A64F31` | Story navigation |
| Clay | `#D9A15F` | Land and secondary surfaces |
| Parchment | `#F3E2BD` | Route, map labels, primary text on ink |
| Wine | `#5A211B` | Metadata and editorial emphasis |

Display type uses Cormorant Garamond. Interface and body type use Source Sans 3. Headings are large and classical; controls remain compact, uppercase, and legible.

## Layout

- Desktop: map and story panel share the first row; the timeline spans the full lower edge.
- Tablet/mobile: map first, then a terracotta story sheet with a visible drag-handle motif, followed by the horizontal timeline.
- The story panel is the only dominant reading surface. Map controls and legends remain compact.

## Interaction

- Marker, timeline, Previous, and Next controls all update the same active-stop state.
- The URL query contains the active stop for sharing and reload persistence.
- Map transitions use `flyTo`; reduced-motion users receive an immediate `jumpTo`.
- Arrow keys move through the journey when focus is not inside a text field.
- Future routes are quiet and dashed. Completed routes are solid with directional arrowheads.

## Cartography

- MapLibre reads a same-origin PMTiles vector archive.
- Land is clay; water is ink.
- Low zooms show country-level labels only to preserve clarity.
- Every proposed location is editorially labeled; the visual treatment never implies certainty the source does not support.

## Component shape

HeroUI components are restyled as flat pottery plaques:

- 0–2 px radii on controls and chips
- 8–12 px only on the mobile story sheet
- Fine one-pixel borders
- No glass cards, gradients masquerading as depth, or bubbly controls
- Motion is functional and restrained
