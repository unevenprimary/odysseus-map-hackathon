# Odysseus — A Journey Through Myth

An interactive, source-aware map of Odysseus’ voyage home. The experience combines a custom black-figure pottery interface, a guided 17-stop story, directional route lines, a horizontal timeline, and an explorable MapLibre map.

## What is included

- Tappable map points with synchronized stories, Homeric book references, durations, modern location proposals, and coordinate details
- Completed and future route states, including the failed approach to Ithaca, returns to Aeolia and Aeaea, and the second encounter with Charybdis
- A bundled Mediterranean PMTiles basemap, read directly in the browser through MapLibre
- Custom-hosted GeoJSON for all stop and route data
- Explicit confidence labels: named landmark, traditional identification, or proposed identification
- Responsive desktop and mobile layouts, keyboard arrow navigation, reduced-motion support, and deep links such as `?stop=cyclopes`

## Stack

- React 19 + TypeScript + Vite
- MapLibre GL JS
- PMTiles + Protomaps basemap styling
- HeroUI v3 + Tailwind CSS v4
- Vitest

There is no backend, database, account system, map API key, or hosted POI service.

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:5173`.

Other commands:

```bash
npm test
npm run lint
npm run build
npm run preview
```

## Data architecture

- [`public/data/odyssey-stops.geojson`](public/data/odyssey-stops.geojson) is the canonical story and POI dataset.
- [`public/data/odyssey-route.geojson`](public/data/odyssey-route.geojson) contains ordered route segments and return passages.
- [`public/maps/mediterranean.pmtiles`](public/maps/mediterranean.pmtiles) is the same-origin vector basemap.
- [`odysseus map/`](odysseus%20map/) contains the original research GeoJSON supplied at project start.

GeoJSON coordinates always use `[longitude, latitude]`.

The app presents one possible western-Mediterranean reconstruction. Homer’s geography is not a solved itinerary; each card explains whether its location is a named landmark, a traditional association, or a speculative proposal.

## Refresh the PMTiles basemap

Install the [PMTiles CLI](https://docs.protomaps.com/pmtiles/cli), choose a recent build from the [official Protomaps builds page](https://maps.protomaps.com/builds/), and extract the Mediterranean region:

```bash
pmtiles extract \
  https://build.protomaps.com/20260720.pmtiles \
  public/maps/mediterranean.pmtiles \
  --bbox=-8,30,30,45 \
  --maxzoom=8
```

The bundled archive is approximately 30 MB. It is intentionally served from the same origin, avoiding CORS and tile-provider runtime dependencies. Set `VITE_PMTILES_URL` only when using another PMTiles host that supports HTTP range requests and CORS.

## Sources and licensing

Story summaries cite the public-domain A. T. Murray translation on [Perseus](https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0136). The route follows the reconstruction attributed to Peter T. Struck as presented by [World History Encyclopedia](https://www.worldhistory.org/image/15906/map-of-odysseus-10-year-journey-home/), with additional route events and timing checked against the poem.

The reference map itself is not included or remixed. All interface artwork is original.

Basemap data is © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), distributed under the ODbL, and packaged with Protomaps. Attribution is visible on the map.

Application source code is released under the [MIT License](LICENSE).
