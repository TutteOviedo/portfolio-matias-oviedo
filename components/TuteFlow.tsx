"use client";

import { useEffect, useRef } from "react";
import { Cube, Piece, PieceKind, Point, SIZES, project, toPoints } from "./Isometric";
import PlayToggle from "./PlayToggle";
import { useLanguage } from "./LanguageProvider";
import { dictionary } from "@/lib/i18n/dictionary";
import { useAutoStep } from "@/lib/useAutoStep";

type NodeId = "chat" | "api" | "lambda" | "limit" | "claude" | "titan" | "s3" | "github";

// wire: recorrido del cable desde la Lambda hasta la pieza. Todo pasa por la
// Lambda: Claude nunca habla directo con GitHub ni con la base.
const NODES: Record<NodeId, { x: number; y: number; kind: PieceKind; label: string; wire: Point[] }> = {
  lambda: { x: 8, y: 5, kind: "rack", label: "Lambda", wire: [[8, 5]] },
  api: { x: 3.8, y: 5, kind: "box", label: "API Gateway", wire: [[8, 5], [3.8, 5]] },
  chat: { x: 1.9, y: 8.4, kind: "screen", label: "Chat", wire: [[8, 5], [3.8, 5], [3.8, 8.4], [1.9, 8.4]] },
  limit: { x: 6.8, y: 9.2, kind: "db", label: "DynamoDB", wire: [[8, 5], [7.1, 5], [7.1, 9.2], [6.8, 9.2]] },
  claude: { x: 13.6, y: 5, kind: "chip", label: "Claude", wire: [[8, 5], [13.6, 5]] },
  titan: { x: 12, y: 0.8, kind: "box", label: "Titan", wire: [[8, 5], [8.9, 5], [8.9, 0.8], [12, 0.8]] },
  s3: { x: 6.8, y: 0.8, kind: "db", label: "S3", wire: [[8, 5], [7.1, 5], [7.1, 0.8], [6.8, 0.8]] },
  github: { x: 12.6, y: 9, kind: "box", label: "GitHub", wire: [[8, 5], [8.9, 5], [8.9, 9], [12.6, 9]] },
};

// Qué pieza se enciende en cada paso, en el orden de dictionary.tuteFlow.steps.
const STEP_NODES: NodeId[] = ["chat", "limit", "claude", "titan", "s3", "github", "claude", "chat"];

// Las piezas del fondo se dibujan primero, para que las de adelante las tapen.
const DRAW_ORDER = (Object.keys(NODES) as NodeId[]).sort(
  (a, b) => NODES[a].x + NODES[a].y - (NODES[b].x + NODES[b].y),
);

const W = 16;
const H = 10.4;
const M = 0.8;
const FLOOR = [project(-M, -M), project(W + M, -M), project(W + M, H + M), project(-M, H + M)];
const GRID = [
  ...Array.from({ length: 9 }, (_, i) => [project(i * 2, -M), project(i * 2, H + M)]),
  ...Array.from({ length: 6 }, (_, i) => [project(-M, i * 2), project(W + M, i * 2)]),
];

function pointAlong(points: Point[], progress: number): Point {
  const lengths = points.slice(1).map(([x, y], i) => Math.hypot(x - points[i][0], y - points[i][1]));
  let left = lengths.reduce((a, b) => a + b, 0) * progress;
  for (let i = 0; i < lengths.length; i++) {
    if (lengths[i] > 0 && left <= lengths[i]) {
      const k = left / lengths[i];
      const [a, b] = [points[i], points[i + 1]];
      return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
    }
    left -= lengths[i];
  }
  return points[points.length - 1];
}

const TRAVEL_MS = 1100;

export default function TuteFlow() {
  const { t } = useLanguage();
  const d = dictionary.tuteFlow;
  const { ref, step, playing, running, pick, toggle } = useAutoStep<HTMLDivElement>(d.steps.length, 3600);
  const packet = useRef<SVGGElement>(null);
  const previous = useRef(0);
  const active = STEP_NODES[step];

  // El paquete va de la pieza anterior a la nueva, siempre por los cables.
  useEffect(() => {
    const from = STEP_NODES[previous.current];
    const to = STEP_NODES[step];
    previous.current = step;
    const el = packet.current;
    if (!el || from === to || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const route = [...NODES[from].wire].reverse().concat(NODES[to].wire);
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const u = Math.min(1, Math.max(0, (now - start) / TRAVEL_MS));
      const eased = u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u);
      const [x, y] = project(...pointAlong(route, eased));
      el.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      el.style.visibility = u < 1 ? "visible" : "hidden";
      if (u < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      el.style.visibility = "hidden";
    };
  }, [step]);

  return (
    <div className={`flow${running ? "" : " paused"}`} ref={ref}>
      <svg className="flow-scene" viewBox="-322 -92 804 560" role="img" aria-label={t(d.sceneLabel)}>
        <polygon className="iso-floor-edge" points={toPoints(FLOOR.map(([x, y]) => [x, y + 14]))} />
        <polygon className="iso-floor" points={toPoints(FLOOR)} />
        {GRID.map((line, i) => (
          <polyline key={i} className="iso-grid" points={toPoints(line)} />
        ))}
        {DRAW_ORDER.map((id) => {
          const points = toPoints(NODES[id].wire.map(([x, y]) => project(x, y)));
          return (
            <g key={id}>
              <polyline className="flow-wire" points={points} />
              <polyline className="flow-pulse" points={points} />
            </g>
          );
        })}
        <g className="iso-amber" ref={packet} style={{ visibility: "hidden" }}>
          <Cube x={-0.35} y={-0.35} w={0.7} d={0.7} h={0.6} />
        </g>
        {DRAW_ORDER.map((id) => {
          const { x, y, kind } = NODES[id];
          const target = STEP_NODES.indexOf(id);
          return (
            <g
              key={id}
              className={`flow-node${id === active ? " on" : ""}${target < 0 ? "" : " pickable"}`}
              onClick={target < 0 ? undefined : () => pick(target)}
            >
              <Piece kind={kind} cx={x} cy={y} />
            </g>
          );
        })}
        {DRAW_ORDER.map((id) => {
          const { x, y, kind, label } = NODES[id];
          const [X, Y] = project(x, y, SIZES[kind][2]);
          const width = label.length * 9.6 + 24;
          return (
            <g key={id} className={`flow-label${id === active ? " on" : ""}`} transform={`translate(${X} ${Y - 34})`}>
              <g>
                <rect x={-width / 2} y={-16} width={width} height={32} rx={8} />
                <text textAnchor="middle" y={6}>{label}</text>
              </g>
            </g>
          );
        })}
      </svg>

      <div className="flow-side">
        <ol className="flow-steps">
          {d.steps.map((s, i) => (
            <li key={i}>
              <button type="button" aria-current={i === step ? "step" : undefined} onClick={() => pick(i)}>
                <span className="flow-num">{i + 1}</span>
                <span>
                  <b>{t(s.title)}</b>
                  {i === step && <span className="flow-text">{t(s.body)}</span>}
                </span>
              </button>
            </li>
          ))}
        </ol>
        <PlayToggle playing={playing} onToggle={toggle} />
      </div>
    </div>
  );
}
