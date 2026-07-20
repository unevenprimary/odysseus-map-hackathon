import { layers, namedFlavor, type Flavor } from "@protomaps/basemaps";
import type { StyleSpecification } from "maplibre-gl";

function getPmtilesUrl() {
  if (import.meta.env.VITE_PMTILES_URL) {
    return import.meta.env.VITE_PMTILES_URL;
  }

  return new URL(
    "maps/mediterranean.pmtiles",
    `${window.location.origin}${import.meta.env.BASE_URL}`,
  ).href;
}

const potteryFlavor: Flavor = {
  ...namedFlavor("dark"),
  background: "#17110e",
  earth: "#d9a15f",
  park_a: "#c98a4e",
  park_b: "#d29757",
  hospital: "#c9874a",
  industrial: "#b97943",
  school: "#cb8d50",
  wood_a: "#a86b32",
  wood_b: "#b77738",
  pedestrian: "#d6a061",
  scrub_a: "#b97943",
  scrub_b: "#c48749",
  glacier: "#f3e2bd",
  sand: "#e4b875",
  beach: "#e8c486",
  aerodrome: "#b77a45",
  runway: "#9b5f34",
  water: "#17110e",
  zoo: "#b87940",
  military: "#8c4c37",
  tunnel_other_casing: "#17110e",
  tunnel_minor_casing: "#17110e",
  tunnel_link_casing: "#17110e",
  tunnel_major_casing: "#17110e",
  tunnel_highway_casing: "#17110e",
  tunnel_other: "#7f4c2d",
  tunnel_minor: "#8e5631",
  tunnel_link: "#955a32",
  tunnel_major: "#a46b3f",
  tunnel_highway: "#b97943",
  pier: "#3b2a22",
  buildings: "#b97643",
  minor_service_casing: "#ac6d3a",
  minor_casing: "#a86b3a",
  link_casing: "#a56538",
  major_casing_late: "#8c4c30",
  highway_casing_late: "#7d402c",
  other: "#b17743",
  minor_service: "#d7a25f",
  minor_a: "#dfa966",
  minor_b: "#d59a57",
  link: "#e4b475",
  major_casing_early: "#9a5834",
  major: "#efd19a",
  highway_casing_early: "#8c4b31",
  highway: "#f3e2bd",
  railway: "#5f3829",
  boundaries: "#7f4933",
  bridges_other_casing: "#17110e",
  bridges_minor_casing: "#17110e",
  bridges_link_casing: "#17110e",
  bridges_major_casing: "#17110e",
  bridges_highway_casing: "#17110e",
  bridges_other: "#c78b50",
  bridges_minor: "#d9a15f",
  bridges_link: "#e1af70",
  bridges_major: "#efd19a",
  bridges_highway: "#f3e2bd",
  roads_label_minor: "#4b2e24",
  roads_label_minor_halo: "#d9a15f",
  roads_label_major: "#2c1c17",
  roads_label_major_halo: "#e4b875",
  ocean_label: "#cf7a45",
  subplace_label: "#3a241d",
  subplace_label_halo: "#d9a15f",
  city_label: "#271914",
  city_label_halo: "#dfa967",
  state_label: "#512f24",
  state_label_halo: "#d9a15f",
  country_label: "#241612",
  address_label: "#493027",
  address_label_halo: "#d9a15f",
  regular: "Noto Sans Regular",
  bold: "Noto Sans Regular",
  landcover: {
    barren: "#c98b50",
    farmland: "#d39a59",
    forest: "#b97843",
    glacier: "#f3e2bd",
    grassland: "#cf9252",
    scrub: "#bd7d45",
    urban_area: "#d6a061",
  },
};

export function createPotteryStyle(): StyleSpecification {
  const quietUntilZoomFive = new Set([
    "address_label",
    "earth_label_islands",
    "places_locality",
    "places_subplace",
    "pois",
    "roads_labels_major",
    "roads_labels_minor",
    "roads_shields",
    "water_label_lakes",
    "water_waterway_label",
  ]);
  const basemapLayers = layers("protomaps", potteryFlavor, {
    lang: "en",
  }).map((layer) =>
    quietUntilZoomFive.has(layer.id)
      ? { ...layer, minzoom: Math.max(layer.minzoom ?? 0, 5) }
      : layer,
  );

  return {
    version: 8,
    name: "Odysseus black-figure",
    glyphs:
      "https://protomaps.github.io/basemaps-assets/fonts/{fontstack}/{range}.pbf",
    sprite: "https://protomaps.github.io/basemaps-assets/sprites/v4/dark",
    sources: {
      protomaps: {
        type: "vector",
        url: `pmtiles://${getPmtilesUrl()}`,
        attribution:
          '<a href="https://protomaps.com">Protomaps</a> · © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      },
    },
    layers: basemapLayers,
  };
}
