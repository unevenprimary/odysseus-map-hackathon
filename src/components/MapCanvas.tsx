import { useEffect, useRef } from "react";
import maplibregl, {
  type GeoJSONSource,
  type Map as MapLibreMap,
  type MapMouseEvent,
  type MapGeoJSONFeature,
} from "maplibre-gl";
import { Protocol } from "pmtiles";
import { createPotteryStyle } from "../lib/map-style";
import { ROUTE_URL } from "../lib/journey";
import type { StopFeature, StopsCollection } from "../types";

interface MapCanvasProps {
  stops: StopsCollection;
  activeStop: StopFeature;
  onSelect: (stop: StopFeature) => void;
}

let protocolRegistered = false;

function registerPmtilesProtocol() {
  if (protocolRegistered) return;
  const protocol = new Protocol();
  maplibregl.addProtocol("pmtiles", protocol.tile);
  protocolRegistered = true;
}

function addArrowImage(map: MapLibreMap) {
  if (map.hasImage("route-arrow")) return;

  const size = 32;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  if (!context) return;

  context.clearRect(0, 0, size, size);
  context.fillStyle = "#f3e2bd";
  context.beginPath();
  context.moveTo(28, 16);
  context.lineTo(7, 5);
  context.lineTo(11, 16);
  context.lineTo(7, 27);
  context.closePath();
  context.fill();

  const image = context.getImageData(0, 0, size, size);
  map.addImage("route-arrow", image, { pixelRatio: 2 });
}

export function MapCanvas({
  stops,
  activeStop,
  onSelect,
}: MapCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const activeRef = useRef(activeStop);

  useEffect(() => {
    activeRef.current = activeStop;
  }, [activeStop]);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    registerPmtilesProtocol();

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: createPotteryStyle(),
      center: [12, 38],
      zoom: 3.15,
      minZoom: 2.2,
      maxZoom: 9,
      maxBounds: [
        [-14, 26],
        [36, 47],
      ],
      attributionControl: false,
      dragRotate: false,
      pitchWithRotate: false,
    });

    mapRef.current = map;
    map.addControl(
      new maplibregl.NavigationControl({
        showCompass: false,
        visualizePitch: false,
      }),
      "top-left",
    );
    map.addControl(
      new maplibregl.AttributionControl({ compact: true }),
      "bottom-left",
    );

    map.on("load", () => {
      addArrowImage(map);

      map.addSource("odyssey-route", {
        type: "geojson",
        data: ROUTE_URL,
      });
      map.addSource("odyssey-stops", {
        type: "geojson",
        data: stops,
      });

      map.addLayer({
        id: "route-future",
        type: "line",
        source: "odyssey-route",
        paint: {
          "line-color": "#f3e2bd",
          "line-opacity": 0.25,
          "line-width": ["interpolate", ["linear"], ["zoom"], 2, 1.2, 7, 2.5],
          "line-dasharray": [1.5, 2.5],
        },
      });
      map.addLayer({
        id: "route-completed",
        type: "line",
        source: "odyssey-route",
        filter: ["<=", ["get", "sequence"], activeRef.current.properties.order],
        paint: {
          "line-color": "#f3e2bd",
          "line-opacity": 0.95,
          "line-width": ["interpolate", ["linear"], ["zoom"], 2, 2, 7, 4],
        },
      });
      map.addLayer({
        id: "route-arrows",
        type: "symbol",
        source: "odyssey-route",
        filter: ["<=", ["get", "sequence"], activeRef.current.properties.order],
        layout: {
          "symbol-placement": "line",
          "symbol-spacing": 110,
          "icon-image": "route-arrow",
          "icon-size": ["interpolate", ["linear"], ["zoom"], 2, 0.7, 7, 1],
          "icon-allow-overlap": true,
          "icon-ignore-placement": true,
          "icon-rotation-alignment": "map",
        },
        paint: {
          "icon-opacity": 0.95,
        },
      });
      map.addLayer({
        id: "stop-halo",
        type: "circle",
        source: "odyssey-stops",
        paint: {
          "circle-radius": ["interpolate", ["linear"], ["zoom"], 2, 9, 7, 14],
          "circle-color": "#17110e",
          "circle-opacity": 0.84,
          "circle-stroke-color": "#f3e2bd",
          "circle-stroke-width": 1,
        },
      });
      map.addLayer({
        id: "stop-active",
        type: "circle",
        source: "odyssey-stops",
        filter: ["==", ["get", "id"], activeRef.current.properties.id],
        paint: {
          "circle-radius": ["interpolate", ["linear"], ["zoom"], 2, 13, 7, 19],
          "circle-color": "#d47a42",
          "circle-stroke-color": "#f3e2bd",
          "circle-stroke-width": 3,
        },
      });
      map.addLayer({
        id: "stop-number",
        type: "symbol",
        source: "odyssey-stops",
        layout: {
          "text-field": ["to-string", ["get", "order"]],
          "text-font": ["Noto Sans Regular"],
          "text-size": ["interpolate", ["linear"], ["zoom"], 2, 9, 7, 12],
          "text-allow-overlap": true,
        },
        paint: {
          "text-color": "#f3e2bd",
        },
      });
      map.addLayer({
        id: "stop-label",
        type: "symbol",
        source: "odyssey-stops",
        minzoom: 3.1,
        layout: {
          "text-field": ["upcase", ["get", "name"]],
          "text-font": ["Noto Sans Regular"],
          "text-size": ["interpolate", ["linear"], ["zoom"], 3, 10, 7, 13],
          "text-offset": [0, 1.65],
          "text-anchor": "top",
          "text-letter-spacing": 0.08,
          "text-max-width": 12,
          "text-optional": true,
        },
        paint: {
          "text-color": "#f3e2bd",
          "text-halo-color": "#17110e",
          "text-halo-width": 2,
        },
      });

      const selectStop = (
        event: MapMouseEvent & { features?: MapGeoJSONFeature[] },
      ) => {
        const id = event.features?.[0]?.properties?.id as string | undefined;
        const stop = stops.features.find(
          (candidate) => candidate.properties.id === id,
        );
        if (stop) onSelect(stop);
      };

      map.on("click", "stop-halo", selectStop);
      map.on("mouseenter", "stop-halo", () => {
        map.getCanvas().style.cursor = "pointer";
      });
      map.on("mouseleave", "stop-halo", () => {
        map.getCanvas().style.cursor = "";
      });
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [onSelect, stops]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map?.isStyleLoaded()) return;

    const order = activeStop.properties.order;
    const id = activeStop.properties.id;

    map.setFilter("route-completed", ["<=", ["get", "sequence"], order]);
    map.setFilter("route-arrows", ["<=", ["get", "sequence"], order]);
    map.setFilter("stop-active", ["==", ["get", "id"], id]);

    const source = map.getSource("odyssey-stops") as GeoJSONSource | undefined;
    source?.setData(stops);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const coordinates = activeStop.geometry.coordinates;

    if (reducedMotion) {
      map.jumpTo({ center: coordinates, zoom: Math.max(map.getZoom(), 4.3) });
    } else {
      map.flyTo({
        center: coordinates,
        zoom: Math.max(map.getZoom(), 4.3),
        duration: 1100,
        essential: false,
      });
    }
  }, [activeStop, stops]);

  return (
    <div className="map-wrap">
      <div
        ref={containerRef}
        className="map-canvas"
        aria-label={`Interactive map centered on ${activeStop.properties.name}`}
      />
      <div className="map-legend" aria-label="Location confidence legend">
        <span><i className="legend-dot anchored" />Anchored</span>
        <span><i className="legend-dot traditional" />Traditional</span>
        <span><i className="legend-dot speculative" />Proposed</span>
      </div>
      <div className="map-caption">
        Proposed route · locations beyond named Greek landmarks are debated
      </div>
    </div>
  );
}
