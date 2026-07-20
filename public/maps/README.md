# Mediterranean PMTiles archive

`mediterranean.pmtiles` is a same-origin extract of the Protomaps daily planet build dated 2026-07-20.

- Source: `https://build.protomaps.com/20260720.pmtiles`
- Bounds: `-8,30,30,45`
- Maximum zoom: `8`
- Generated with `go-pmtiles` v1.31.1
- Data: © OpenStreetMap contributors, ODbL

Regenerate with:

```bash
pmtiles extract \
  https://build.protomaps.com/20260720.pmtiles \
  public/maps/mediterranean.pmtiles \
  --bbox=-8,30,30,45 \
  --maxzoom=8
```
