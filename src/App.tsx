import { Button } from "@heroui/react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AboutDrawer } from "./components/AboutDrawer";
import { JourneyTimeline } from "./components/JourneyTimeline";
import { MapCanvas } from "./components/MapCanvas";
import { StoryPanel } from "./components/StoryPanel";
import {
  getAdjacentStop,
  getStopFromUrl,
  loadStops,
  updateStopUrl,
} from "./lib/journey";
import type { StopFeature, StopsCollection } from "./types";

function GreekKey() {
  return (
    <svg
      className="greek-key"
      viewBox="0 0 160 12"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M0 1h15v7H8V4h3v1H10v1h3V3H3v6h15V2h15v7h-8V5h4v1h-2v1h4V3H20v6h15V1h15v7h-7V4h3v1h-1v1h3V3H38v6h15V2h15v7h-8V5h4v1h-2v1h4V3H55v6h15V1h15v7h-7V4h3v1h-1v1h3V3H73v6h15V2h15v7h-8V5h4v1h-2v1h4V3H90v6h15V1h15v7h-7V4h3v1h-1v1h3V3h-10v6h15V2h15v7h-8V5h4v1h-2v1h4V3h-11v6h15V1h20" />
    </svg>
  );
}

export default function App() {
  const [stops, setStops] = useState<StopsCollection | null>(null);
  const [activeStop, setActiveStop] = useState<StopFeature | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    loadStops(controller.signal)
      .then((collection) => {
        setStops(collection);
        setActiveStop(getStopFromUrl(collection.features));
      })
      .catch((reason: unknown) => {
        if (reason instanceof DOMException && reason.name === "AbortError") return;
        setError(
          reason instanceof Error ? reason.message : "The voyage could not load.",
        );
      });

    return () => controller.abort();
  }, []);

  const selectStop = useCallback((stop: StopFeature) => {
    setActiveStop(stop);
    updateStopUrl(stop);
  }, []);

  const activeIndex = useMemo(() => {
    if (!stops || !activeStop) return -1;
    return stops.features.findIndex(
      (stop) => stop.properties.id === activeStop.properties.id,
    );
  }, [activeStop, stops]);

  const move = useCallback(
    (offset: -1 | 1) => {
      if (!stops || !activeStop) return;
      selectStop(getAdjacentStop(stops.features, activeStop, offset));
    },
    [activeStop, selectStop, stops],
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [move]);

  if (error) {
    return (
      <main className="error-state">
        <span className="eyebrow">The winds are against us</span>
        <h1>The journey data could not be loaded.</h1>
        <p>{error}</p>
        <Button className="myth-button primary" onPress={() => location.reload()}>
          Try again
        </Button>
      </main>
    );
  }

  if (!stops || !activeStop) {
    return (
      <main className="loading-state" aria-live="polite">
        <div className="loading-amphora" aria-hidden="true" />
        <span className="eyebrow">Unfurling the route</span>
        <p>Loading the wine-dark sea…</p>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <header className="site-header">
        <a
          className="brand"
          href="?stop=troy"
          onClick={(event) => {
            event.preventDefault();
            selectStop(stops.features[0]);
          }}
        >
          <span className="brand-mark" aria-hidden="true">Ω</span>
          <span>
            <strong>Odysseus</strong>
            <small>A journey through myth</small>
          </span>
        </a>
        <nav className="header-nav" aria-label="Primary navigation">
          <button type="button" onClick={() => selectStop(stops.features[0])}>
            Journey
          </button>
          <a
            href={activeStop.properties.sourceUrl}
            target="_blank"
            rel="noreferrer"
          >
            Books
          </a>
          <AboutDrawer />
        </nav>
        <div className="header-progress" aria-label="Journey progress">
          <span style={{ width: `${(activeStop.properties.order / 17) * 100}%` }} />
        </div>
        <GreekKey />
      </header>

      <div className="experience">
        <section className="map-region" aria-label="Journey map">
          <MapCanvas
            stops={stops}
            activeStop={activeStop}
            onSelect={selectStop}
          />
        </section>

        <section className="story-region" aria-label="Selected stop story">
          <StoryPanel
            stop={activeStop}
            canGoBack={activeIndex > 0}
            canGoForward={activeIndex < stops.features.length - 1}
            onBack={() => move(-1)}
            onForward={() => move(1)}
          />
        </section>

        <section className="timeline-region" aria-label="Journey timeline">
          <JourneyTimeline
            stops={stops.features}
            activeStop={activeStop}
            onSelect={selectStop}
          />
        </section>
      </div>
    </main>
  );
}
