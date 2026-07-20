import { Button, Chip, Tabs } from "@heroui/react";
import type { StopFeature } from "../types";
import { MythVignette } from "./MythVignette";

interface StoryPanelProps {
  stop: StopFeature;
  canGoBack: boolean;
  canGoForward: boolean;
  onBack: () => void;
  onForward: () => void;
}

const confidenceCopy = {
  anchored: "Named landmark",
  traditional: "Traditional identification",
  speculative: "Proposed identification",
};

export function StoryPanel({
  stop,
  canGoBack,
  canGoForward,
  onBack,
  onForward,
}: StoryPanelProps) {
  const { properties } = stop;

  return (
    <article className="story-panel" aria-labelledby="stop-title">
      <div className="sheet-handle" aria-hidden="true" />
      <MythVignette stopId={properties.id} />

      <div className="story-scroll">
        <div className="story-kicker">
          <span>Stop {String(properties.order).padStart(2, "0")} of 17</span>
          <span>{properties.bookRef}</span>
        </div>

        <div className="story-title-row">
          <div>
            <p className="greek-name">{properties.greekName}</p>
            <h1 id="stop-title">{properties.name}</h1>
          </div>
          <span className="story-number">{properties.order}</span>
        </div>

        <p className="story-eyebrow">{properties.eyebrow}</p>
        <p className="story-summary">{properties.summary}</p>

        <div className="story-meta">
          <Chip className={`confidence-chip ${properties.confidence}`}>
            {confidenceCopy[properties.confidence]}
          </Chip>
          <span>{properties.durationLabel}</span>
        </div>

        <Tabs.Root
          key={properties.id}
          defaultSelectedKey="story"
          className="story-tabs"
        >
          <Tabs.ListContainer className="story-tab-container">
            <Tabs.List aria-label="Stop details" className="story-tab-list">
              <Tabs.Tab id="story" className="story-tab">
                The story
                <Tabs.Indicator className="story-tab-indicator" />
              </Tabs.Tab>
              <Tabs.Tab id="location" className="story-tab">
                Why here?
                <Tabs.Indicator className="story-tab-indicator" />
              </Tabs.Tab>
            </Tabs.List>
          </Tabs.ListContainer>
          <Tabs.Panel id="story" className="story-tab-panel">
            <p>{properties.story}</p>
          </Tabs.Panel>
          <Tabs.Panel id="location" className="story-tab-panel">
            <p>{properties.whyHere}</p>
            <dl className="location-facts">
              <div>
                <dt>Candidate</dt>
                <dd>{properties.modernCandidate}</dd>
              </div>
              <div>
                <dt>Coordinates</dt>
                <dd>
                  {Math.abs(stop.geometry.coordinates[1]).toFixed(3)}° N,{" "}
                  {Math.abs(stop.geometry.coordinates[0]).toFixed(3)}°{" "}
                  {stop.geometry.coordinates[0] < 0 ? "W" : "E"}
                </dd>
              </div>
            </dl>
          </Tabs.Panel>
        </Tabs.Root>

        <a
          className="source-link"
          href={properties.sourceUrl}
          target="_blank"
          rel="noreferrer"
        >
          Read the passage · {properties.sourceLabel}
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      <nav className="story-nav" aria-label="Journey navigation">
        <Button
          className="myth-button secondary"
          isDisabled={!canGoBack}
          onPress={onBack}
        >
          <span aria-hidden="true">←</span> Previous
        </Button>
        <Button
          className="myth-button primary"
          isDisabled={!canGoForward}
          onPress={onForward}
        >
          Next stop <span aria-hidden="true">→</span>
        </Button>
      </nav>
    </article>
  );
}
