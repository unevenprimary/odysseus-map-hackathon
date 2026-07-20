import type { StopFeature, StopsCollection } from "../types";

export const STOPS_URL = "/data/odyssey-stops.geojson";
export const ROUTE_URL = "/data/odyssey-route.geojson";

export function isStopsCollection(value: unknown): value is StopsCollection {
  if (!value || typeof value !== "object") return false;

  const candidate = value as Partial<StopsCollection>;

  return (
    candidate.type === "FeatureCollection" &&
    Array.isArray(candidate.features) &&
    candidate.features.length > 0 &&
    candidate.features.every(isStopFeature)
  );
}

function isStopFeature(value: unknown): value is StopFeature {
  if (!value || typeof value !== "object") return false;

  const feature = value as Partial<StopFeature>;
  const coordinates = feature.geometry?.coordinates;
  const properties = feature.properties;

  return Boolean(
    feature.type === "Feature" &&
      feature.geometry?.type === "Point" &&
      Array.isArray(coordinates) &&
      coordinates.length === 2 &&
      coordinates.every(Number.isFinite) &&
      properties &&
      typeof properties.id === "string" &&
      Number.isInteger(properties.order) &&
      typeof properties.name === "string" &&
      typeof properties.story === "string",
  );
}

export async function loadStops(signal?: AbortSignal): Promise<StopsCollection> {
  const response = await fetch(STOPS_URL, { signal });

  if (!response.ok) {
    throw new Error(`Journey data returned ${response.status}.`);
  }

  const data: unknown = await response.json();

  if (!isStopsCollection(data)) {
    throw new Error("Journey data has an unexpected shape.");
  }

  return {
    ...data,
    features: [...data.features].sort(
      (a, b) => a.properties.order - b.properties.order,
    ),
  };
}

export function getStopFromUrl(stops: StopFeature[]): StopFeature {
  const slug = new URLSearchParams(window.location.search).get("stop");
  return stops.find((stop) => stop.properties.id === slug) ?? stops[0];
}

export function updateStopUrl(stop: StopFeature): void {
  const url = new URL(window.location.href);
  url.searchParams.set("stop", stop.properties.id);
  window.history.replaceState({}, "", url);
}

export function getAdjacentStop(
  stops: StopFeature[],
  active: StopFeature,
  offset: -1 | 1,
): StopFeature {
  const index = stops.findIndex(
    (stop) => stop.properties.id === active.properties.id,
  );
  const nextIndex = Math.min(Math.max(index + offset, 0), stops.length - 1);
  return stops[nextIndex];
}
