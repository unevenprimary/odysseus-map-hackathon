---
name: architecture
description: Component, data, map, and interaction flow.
triggers: [architecture, map flow, state, integration]
edges:
  - target: context/stack.md
    condition: when implementation details or library APIs matter
  - target: context/conventions.md
    condition: before adding components, data, or layers
  - target: patterns/map-and-pmtiles.md
    condition: when changing map rendering
last_updated: 2026-07-20
---

# Architecture

## System Overview

Browser loads `App` → `loadStops` fetches the app-hosted POI GeoJSON → URL selects the active stop → `App` owns shared journey state → `MapCanvas`, `StoryPanel`, and `JourneyTimeline` render that state → any marker, timeline, button, or keyboard action updates the same active stop and URL.

`MapCanvas` registers the PMTiles protocol once → MapLibre loads the bundled regional vector archive → the custom pottery style renders the basemap → app-hosted route and POI GeoJSON sources are layered above it → active-order filters distinguish completed and future travel.

## Key Components

- **App** — data loading, active-stop state, URL synchronization, and keyboard navigation.
- **MapCanvas** — PMTiles protocol, MapLibre lifecycle, route layers, arrow symbols, markers, and map camera.
- **StoryPanel** — editorial story, confidence, location explanation, source link, and Previous/Next.
- **JourneyTimeline** — horizontal ordered navigation with active-stop centering.
- **Static data** — canonical POI/story GeoJSON, route GeoJSON, and the bundled PMTiles archive.

## External Data and Citations

The bundled basemap derives from OpenStreetMap data processed with the Protomaps schema; attribution is mandatory. Story cards link outward to the Perseus Digital Library but store original summaries rather than fetched text. The World History Encyclopedia route page is used only as a reconstruction reference and geography caveat; its artwork is not shipped.

## What Does Not Exist

- No backend, database, authentication, analytics, or server-side rendering.
- No live geocoding, hosted POI API, map key, or runtime tile vendor dependency.
- No claim that the selected route is geographically certain.
