interface MythVignetteProps {
  stopId: string;
}

const waveStops = new Set([
  "cape-malea",
  "cythera",
  "charybdis",
  "thrinacia",
  "ogygia",
]);

export function MythVignette({ stopId }: MythVignetteProps) {
  const isMonster = ["cyclopes", "scylla", "sirens"].includes(stopId);
  const isWave = waveStops.has(stopId);

  return (
    <div className="vignette" aria-hidden="true">
      <svg viewBox="0 0 480 180" role="presentation">
        <path
          className="vignette-border"
          d="M0 20h480M0 160h480M12 12h20l10 8 10-8h20l10 8 10-8h20l10 8 10-8h20l10 8 10-8h20l10 8 10-8h20l10 8 10-8h20l10 8 10-8h20l10 8 10-8h20l10 8 10-8h20l10 8 10-8h20l10 8 10-8h20"
        />
        {isMonster ? (
          <g className="vignette-figure">
            <path d="M210 139c4-27 3-56 19-79 7-10 18-15 29-12 13 4 17 15 17 27 1 16-7 31-3 47l27 17H210Z" />
            <circle cx="250" cy="68" r="11" className="vignette-eye" />
            <path d="M233 92c-25 2-45 13-60 34M269 94c27 5 48 17 62 36M226 112l-18 31M278 113l17 30" />
          </g>
        ) : isWave ? (
          <g className="vignette-figure">
            <path d="M108 122c34-34 74-34 108 0 33 32 72 32 105 0 22-21 46-29 72-20-31-3-51 13-66 31-24 29-78 29-108 0-31-30-72-30-111 0Z" />
            <path d="M225 96c32-18 64-18 95 0-21-2-39 4-53 20-14-16-28-22-42-20Z" />
            <path d="M150 104l31-50 8 50h-39Zm38-52 61 46h-59l-2-46Z" className="vignette-clay" />
            <path d="M130 107c34 10 78 10 120 0-9 24-30 35-61 35-30 0-50-11-59-35Z" />
          </g>
        ) : (
          <g className="vignette-figure">
            <path d="M95 126c61 18 138 18 205 0-16 31-50 44-102 44-50 0-85-13-103-44Z" />
            <path d="M132 122l44-69 9 68M184 51l77 67h-74" className="vignette-clay" />
            <path d="M323 143V72m0 0-18 27m18-27 20 27M323 92l-31 31m31-31 31 31" />
            <circle cx="323" cy="57" r="12" />
          </g>
        )}
        <path
          className="vignette-border lower"
          d="M8 168h20l10-8 10 8h20l10-8 10 8h20l10-8 10 8h20l10-8 10 8h20l10-8 10 8h20l10-8 10 8h20l10-8 10 8h20l10-8 10 8h20l10-8 10 8h20l10-8 10 8h20l10-8 10 8h20"
        />
      </svg>
    </div>
  );
}
