import type { ReactNode } from "react";
import type { WorkVisualKind } from "../data/projects";
import { useMediaQuery } from "../hooks/useMediaQuery";
import "./WorkVisual.css";

/**
 * Small animated illustration for a work card, drawn in a 400×300 box.
 * The bottom fifth stays clear for the card's impact line.
 */
export function WorkVisual({ kind }: { kind: WorkVisualKind }) {
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const Motif = MOTIFS[kind];
  return (
    <svg
      className="work-visual"
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
    >
      <defs>
        <pattern id="wv-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" className="wv-grid-line" />
        </pattern>
      </defs>
      <rect width="400" height="300" fill="url(#wv-grid)" />
      <Motif animate={!reduceMotion} />
    </svg>
  );
}

type MotifProps = { animate: boolean };

/** Moves a dot along a path, unless motion is reduced. */
function Travel({
  path,
  dur,
  begin = "0s",
  animate,
  children,
}: {
  path: string;
  dur: string;
  begin?: string;
  animate: boolean;
  children: ReactNode;
}) {
  if (!animate) return null;
  return (
    <g>
      {children}
      <animateMotion path={path} dur={dur} begin={begin} repeatCount="indefinite" />
    </g>
  );
}

/** Chat with generated code beside a live map preview. */
function Assistant({ animate }: MotifProps) {
  const code = [
    [0, 70, "c"],
    [14, 110, "m"],
    [14, 84, "c"],
    [28, 120, "f"],
    [14, 64, "c"],
    [0, 40, "f"],
  ] as const;
  const route = "M 268 170 C 290 150, 280 120, 305 112 S 340 80, 352 62";
  return (
    <g>
      <rect x="36" y="36" width="210" height="160" rx="8" className="wv-panel" />
      <rect x="128" y="50" width="104" height="18" rx="9" className="wv-fill-m" />
      <rect x="50" y="78" width="80" height="6" rx="3" className="wv-fill-muted" />
      {code.map(([indent, w, tone], i) => (
        <rect
          key={i}
          x={56 + indent}
          y={98 + i * 14}
          width={w}
          height="6"
          rx="3"
          className={`wv-type wv-tone-${tone}`}
          style={{ animationDelay: `${i * 0.35}s` }}
        />
      ))}
      <rect x="256" y="36" width="110" height="160" rx="8" className="wv-panel" />
      <path d="M 256 90 L 366 130 M 256 150 L 366 100 M 300 36 L 320 196" className="wv-road" />
      <path d={route} className="wv-route" />
      <circle cx="352" cy="62" r="5" className="wv-dot-m" />
      <circle cx="352" cy="62" r="5" className="wv-ping" />
      <Travel path={route} dur="4s" animate={animate}>
        <circle r="3" className="wv-dot-c" />
      </Travel>
    </g>
  );
}

/** Scores per release, checked against a threshold by a scanning judge. */
function Evaluation({ animate }: MotifProps) {
  const scores = [0.62, 0.7, 0.66, 0.78, 0.81, 0.79, 0.86, 0.9];
  const base = 200;
  const h = 150;
  const x0 = 60;
  const step = 38;
  const line = scores
    .map((s, i) => `${i ? "L" : "M"} ${x0 + i * step + 11} ${base - s * h}`)
    .join(" ");
  return (
    <g>
      <path d={`M 44 ${base} H 370`} className="wv-axis" />
      <path d={`M 44 ${base - 0.75 * h} H 370`} className="wv-threshold" />
      {scores.map((s, i) => (
        <rect
          key={i}
          x={x0 + i * step}
          y={base - s * h}
          width="22"
          height={s * h}
          className={`wv-bar ${s >= 0.75 ? "wv-bar--pass" : ""}`}
          style={{ animationDelay: `${i * 0.12}s` }}
        />
      ))}
      <path d={line} className="wv-score-line" />
      {scores.map((s, i) => (
        <circle key={i} cx={x0 + i * step + 11} cy={base - s * h} r="3" className="wv-dot-m" />
      ))}
      {animate && <rect x="40" y="40" width="2" height={base - 40} className="wv-scan" />}
    </g>
  );
}

/** An MCP hub wiring tools into the editor agent. */
function Toolkit({ animate }: MotifProps) {
  const hub = { x: 200, y: 118 };
  const nodes = [
    { x: 80, y: 62, label: "JIRA" },
    { x: 320, y: 62, label: "HDS" },
    { x: 80, y: 178, label: "GITLAB" },
    { x: 320, y: 178, label: "SKILLS" },
  ];
  return (
    <g>
      {nodes.map((n, i) => {
        const path = `M ${n.x} ${n.y} L ${hub.x} ${hub.y}`;
        return (
          <g key={n.label}>
            <path d={path} className="wv-edge" />
            <Travel path={path} dur="2.4s" begin={`${i * 0.6}s`} animate={animate}>
              <circle r="3.5" className="wv-dot-c" />
            </Travel>
            <rect x={n.x - 34} y={n.y - 13} width="68" height="26" rx="13" className="wv-node" />
            <text x={n.x} y={n.y + 4} className="wv-label">
              {n.label}
            </text>
          </g>
        );
      })}
      <circle cx={hub.x} cy={hub.y} r="30" className="wv-hub" />
      <circle cx={hub.x} cy={hub.y} r="30" className="wv-ping wv-ping--slow" />
      <text x={hub.x} y={hub.y + 5} className="wv-label wv-label--lg">
        MCP
      </text>
    </g>
  );
}

/** One shell sharing navigation with five federated apps. */
function Federation() {
  const apps = [0, 1, 2, 3, 4];
  return (
    <g>
      <rect x="40" y="34" width="320" height="176" rx="8" className="wv-panel" />
      <rect x="40" y="34" width="320" height="22" rx="8" className="wv-fill-c" />
      <text x="56" y="49" className="wv-label wv-label--left">
        SHARED NAV
      </text>
      <rect x="40" y="56" width="44" height="154" className="wv-fill-muted" />
      {apps.map((i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        return (
          <g key={i} className="wv-tile" style={{ animationDelay: `${i * 0.5}s` }}>
            <rect x={98 + col * 86} y={68 + row * 70} width="74" height="58" rx="5" className="wv-tile-box" />
            <rect x={98 + col * 86} y={68 + row * 70} width="74" height="9" rx="4" className="wv-fill-c" />
            <text x={135 + col * 86} y={106 + row * 70} className="wv-label">
              APP {i + 1}
            </text>
          </g>
        );
      })}
      <rect x="270" y="138" width="74" height="58" rx="5" className="wv-remote" />
      <text x="307" y="171" className="wv-label wv-label--muted">
        REMOTES
      </text>
    </g>
  );
}

/** A vehicle on a route feeding live metric cards. */
function Solutions({ animate }: MotifProps) {
  const road = "M 30 200 C 90 200, 100 120, 160 120 S 230 180, 280 150 S 330 70, 380 60";
  return (
    <g>
      <path d={road} className="wv-road wv-road--wide" />
      <path d={road} className="wv-route" />
      <Travel path={road} dur="6s" animate={animate}>
        <circle r="6" className="wv-dot-c" />
      </Travel>
      {[0, 1].map((i) => (
        <g key={i}>
          <rect x={40 + i * 110} y="36" width="96" height="58" rx="6" className="wv-panel" />
          <rect x={52 + i * 110} y="48" width="40" height="5" rx="2.5" className="wv-fill-muted" />
          {[0, 1, 2, 3, 4].map((b) => (
            <rect
              key={b}
              x={52 + i * 110 + b * 15}
              y="60"
              width="9"
              height="24"
              className="wv-meter"
              style={{ animationDelay: `${(b + i * 3) * 0.3}s` }}
            />
          ))}
        </g>
      ))}
    </g>
  );
}

/** Synthetic checks with an alert that fires inside five minutes. */
function Reliability() {
  const beat =
    "M 30 140 H 110 L 122 110 L 136 172 L 150 92 L 162 140 H 240 L 252 118 L 264 160 L 276 140 H 370";
  return (
    <g>
      <path d="M 30 196 H 370" className="wv-axis" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <g key={i}>
          <path d={`M ${50 + i * 50} 190 V 202`} className="wv-axis" />
          <rect
            x={44 + i * 50}
            y="208"
            width="12"
            height="4"
            rx="2"
            className={i === 4 ? "wv-fill-m" : "wv-fill-c"}
          />
        </g>
      ))}
      <path d={beat} className="wv-beat" />
      <circle cx="330" cy="62" r="7" className="wv-dot-m wv-blink" />
      <rect x="250" y="44" width="62" height="36" rx="6" className="wv-panel" />
      <text x="281" y="67" className="wv-label">
        {"< 5 MIN"}
      </text>
    </g>
  );
}

/** Spotlights on a stage screen showing traffic density. */
function Imagine() {
  const heat = [
    [150, 100, 14],
    [190, 86, 20],
    [236, 110, 12],
    [208, 128, 16],
    [170, 132, 10],
  ];
  return (
    <g>
      <polygon points="70,20 100,20 180,210 120,210" className="wv-beam" />
      <polygon points="300,20 330,20 280,210 220,210" className="wv-beam wv-beam--alt" />
      <rect x="110" y="56" width="180" height="110" rx="6" className="wv-panel" />
      <path d="M 120 150 C 160 120, 200 140, 280 74 M 120 90 L 280 140" className="wv-road" />
      {heat.map(([x, y, r], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={r}
          className="wv-heat"
          style={{ animationDelay: `${i * 0.4}s` }}
        />
      ))}
      <ellipse cx="200" cy="214" rx="140" ry="10" className="wv-stage" />
    </g>
  );
}

const MOTIFS: Record<WorkVisualKind, (p: MotifProps) => ReactNode> = {
  assistant: Assistant,
  evaluation: Evaluation,
  toolkit: Toolkit,
  federation: Federation,
  solutions: Solutions,
  reliability: Reliability,
  imagine: Imagine,
};
