export type Confidence = "anchored" | "traditional" | "speculative";

export interface StopProperties {
  id: string;
  order: number;
  name: string;
  greekName: string;
  modernCandidate: string;
  eyebrow: string;
  summary: string;
  story: string;
  whyHere: string;
  bookRef: string;
  durationLabel: string;
  confidence: Confidence;
  sourceLabel: string;
  sourceUrl: string;
}

export interface StopFeature {
  type: "Feature";
  geometry: {
    type: "Point";
    coordinates: [number, number];
  };
  properties: StopProperties;
}

export interface StopsCollection {
  type: "FeatureCollection";
  features: StopFeature[];
}

export type StoryTab = "story" | "location";
