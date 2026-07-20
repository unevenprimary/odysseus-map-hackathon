import { Button, Drawer } from "@heroui/react";

export function AboutDrawer() {
  return (
    <Drawer>
      <Button className="header-link">About</Button>
      <Drawer.Backdrop className="about-backdrop">
        <Drawer.Content placement="right">
          <Drawer.Dialog className="about-dialog">
            <Drawer.CloseTrigger className="about-close" />
            <Drawer.Header>
              <span className="eyebrow">A map of a poem</span>
              <Drawer.Heading className="about-title">
                Where myth meets the Mediterranean
              </Drawer.Heading>
            </Drawer.Header>
            <Drawer.Body className="about-body">
              <p>
                Homer gives us real landmarks, remembered sailing knowledge,
                and places that resist literal geography. This app presents one
                influential western-Mediterranean reconstruction without
                pretending it is the only possible route.
              </p>
              <h3>How to read the map</h3>
              <ul>
                <li>
                  <strong>Named landmark</strong> — a place explicitly named in
                  the poem and identifiable today.
                </li>
                <li>
                  <strong>Traditional identification</strong> — a long-standing
                  association from ancient or later readers.
                </li>
                <li>
                  <strong>Proposed identification</strong> — a modern route
                  hypothesis chosen to make the voyage explorable.
                </li>
              </ul>
              <h3>Sources and data</h3>
              <p>
                Story summaries cite the public-domain A. T. Murray translation
                on Perseus. The route is adapted from the reconstruction
                attributed to Peter T. Struck and checked against the poem’s
                stated durations. Base-map data comes from OpenStreetMap through
                Protomaps PMTiles.
              </p>
              <a
                href="https://www.worldhistory.org/image/15906/map-of-odysseus-10-year-journey-home/"
                target="_blank"
                rel="noreferrer"
                className="source-link"
              >
                Route reference and caveat ↗
              </a>
              <a
                href="https://docs.protomaps.com/pmtiles/maplibre"
                target="_blank"
                rel="noreferrer"
                className="source-link"
              >
                PMTiles implementation ↗
              </a>
            </Drawer.Body>
            <Drawer.Footer className="about-footer">
              <Button slot="close" className="myth-button primary">
                Return to the voyage
              </Button>
            </Drawer.Footer>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </Drawer>
  );
}
