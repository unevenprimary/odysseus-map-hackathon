import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import type { StopsCollection } from "../types";
import { getAdjacentStop, isStopsCollection } from "./journey";
import { createPotteryStyle } from "./map-style";

const journeyData = JSON.parse(
  readFileSync(
    `${process.cwd()}/public/data/odyssey-stops.geojson`,
    "utf8",
  ),
) as unknown;

describe("Odyssey journey data", () => {
  it("contains a valid, ordered sequence of seventeen stops", () => {
    expect(isStopsCollection(journeyData)).toBe(true);

    const collection = journeyData as StopsCollection;
    const orders = collection.features.map((stop) => stop.properties.order);
    const ids = collection.features.map((stop) => stop.properties.id);

    expect(collection.features).toHaveLength(17);
    expect(orders).toEqual(Array.from({ length: 17 }, (_, index) => index + 1));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("keeps coordinates, sources, stories, and confidence explicit", () => {
    const collection = journeyData as StopsCollection;

    for (const stop of collection.features) {
      const [longitude, latitude] = stop.geometry.coordinates;
      expect(longitude).toBeGreaterThanOrEqual(-180);
      expect(longitude).toBeLessThanOrEqual(180);
      expect(latitude).toBeGreaterThanOrEqual(-90);
      expect(latitude).toBeLessThanOrEqual(90);
      expect(stop.properties.story.length).toBeGreaterThan(80);
      expect(stop.properties.sourceUrl).toMatch(/^https:\/\//);
      expect(["anchored", "traditional", "speculative"]).toContain(
        stop.properties.confidence,
      );
    }
  });

  it("clamps previous and next navigation at the journey ends", () => {
    const { features } = journeyData as StopsCollection;

    expect(getAdjacentStop(features, features[0], -1)).toBe(features[0]);
    expect(getAdjacentStop(features, features[0], 1)).toBe(features[1]);
    expect(getAdjacentStop(features, features[16], 1)).toBe(features[16]);
  });
});

describe("PMTiles map style", () => {
  it("uses a PMTiles vector source and the pottery palette", () => {
    const style = createPotteryStyle();
    const source = style.sources.protomaps;

    expect(source).toMatchObject({
      type: "vector",
    });
    expect("url" in source && source.url).toMatch(/^pmtiles:\/\//);
    expect(style.layers.length).toBeGreaterThan(20);
    expect(style.name).toBe("Odysseus black-figure");
  });
});
