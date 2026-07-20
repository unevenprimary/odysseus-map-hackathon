import { useEffect, useRef } from "react";
import type { StopFeature } from "../types";

interface JourneyTimelineProps {
  stops: StopFeature[];
  activeStop: StopFeature;
  onSelect: (stop: StopFeature) => void;
}

export function JourneyTimeline({
  stops,
  activeStop,
  onSelect,
}: JourneyTimelineProps) {
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    const activeButton = listRef.current?.querySelector<HTMLElement>(
      `[data-stop="${activeStop.properties.id}"]`,
    );

    if (!list || !activeButton) return;

    const activeItem = activeButton.parentElement;
    const activeLeft = activeItem?.offsetLeft ?? activeButton.offsetLeft;
    const activeWidth = activeItem?.clientWidth ?? activeButton.clientWidth;

    list.scrollTo({
      left:
        activeLeft -
        (list.clientWidth - activeWidth) / 2,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }, [activeStop]);

  return (
    <div className="timeline-shell">
      <div className="timeline-heading">
        <div>
          <span className="eyebrow">Ten years · seventeen episodes</span>
          <strong>The journey home</strong>
        </div>
        <span className="timeline-hint">Scroll the route</span>
      </div>
      <ol ref={listRef} className="timeline-list" aria-label="Journey stops">
        {stops.map((stop) => {
          const state =
            stop.properties.order < activeStop.properties.order
              ? "past"
              : stop.properties.id === activeStop.properties.id
                ? "active"
                : "future";

          return (
            <li key={stop.properties.id} className={state}>
              <button
                type="button"
                data-stop={stop.properties.id}
                aria-current={state === "active" ? "step" : undefined}
                onClick={() => onSelect(stop)}
              >
                <span className="timeline-node">
                  {stop.properties.order}
                </span>
                <span className="timeline-copy">
                  <strong>{stop.properties.name}</strong>
                  <small>{stop.properties.durationLabel}</small>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
