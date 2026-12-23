// Piezas isométricas dibujadas con SVG. Los colores salen de las clases
// .iso-* de app/globals.css, así acompañan al tema claro y al oscuro.

export type Point = [number, number];
export type PieceKind = "box" | "db" | "rack" | "chip" | "screen";

type Box = { x: number; y: number; w: number; d: number; h: number; z?: number };

// Ancho, profundidad y alto de cada pieza, en unidades del piso.
export const SIZES: Record<PieceKind, [number, number, number]> = {
  box: [1.9, 1.9, 1],
  db: [1.9, 1.9, 1.5],
  rack: [2.5, 2.5, 2.2],
  chip: [2.8, 2.8, 2.6],
  screen: [3.6, 0.5, 2.4],
};

export const project = (x: number, y: number, z = 0): Point => [(x - y) * 28, (x + y) * 16 - z * 30];

export const toPoints = (points: Point[]) =>
  points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

function Face({ points, className }: { points: Point[]; className: string }) {
  return <polygon points={toPoints(points)} className={className} />;
}

// Rectángulo apoyado sobre la cara izquierda de una caja.
function onLeft(b: Box, from: number, to: number, bottom: number, top: number): Point[] {
  const y = b.y + b.d;
  return [
    project(b.x + from, y, bottom),
    project(b.x + to, y, bottom),
    project(b.x + to, y, top),
    project(b.x + from, y, top),
  ];
}

function onRight(b: Box, from: number, to: number, bottom: number, top: number): Point[] {
  const x = b.x + b.w;
  return [
    project(x, b.y + from, bottom),
    project(x, b.y + to, bottom),
    project(x, b.y + to, top),
    project(x, b.y + from, top),
  ];
}

export function Cube(b: Box) {
  const z = b.z ?? 0;
  const top = z + b.h;
  return (
    <>
      <Face
        className="iso-top"
        points={[
          project(b.x, b.y, top),
          project(b.x + b.w, b.y, top),
          project(b.x + b.w, b.y + b.d, top),
          project(b.x, b.y + b.d, top),
        ]}
      />
      <Face className="iso-left" points={onLeft(b, 0, b.w, z, top)} />
      <Face className="iso-right" points={onRight(b, 0, b.d, z, top)} />
    </>
  );
}

const range = (from: number, to: number, by: number) => {
  const out: number[] = [];
  for (let v = from; v < to; v += by) out.push(v);
  return out;
};

export function Piece({ kind, cx, cy }: { kind: PieceKind; cx: number; cy: number }) {
  const [w, d, h] = SIZES[kind];
  const b: Box = { x: cx - w / 2, y: cy - d / 2, w, d, h };

  switch (kind) {
    case "box":
      return (
        <>
          <Cube {...b} />
          <Face className="iso-light" points={onLeft(b, 0.3, w - 0.3, h * 0.35, h * 0.6)} />
        </>
      );

    case "db": {
      const [X, Y] = project(cx, cy);
      const rx = (w / 2) * 39.6;
      const ry = (w / 2) * 22.6;
      const H = h * 30;
      return (
        <>
          <path className="iso-left" d={`M${X - rx} ${Y}V${Y - H}H${X + rx}V${Y}A${rx} ${ry} 0 0 1 ${X - rx} ${Y}z`} />
          <path className="iso-right" d={`M${X} ${Y + ry}V${Y - H}H${X + rx}V${Y}A${rx} ${ry} 0 0 1 ${X} ${Y + ry}z`} />
          {[0.36, 0.68].map((k) => (
            <path key={k} className="iso-ring" d={`M${X - rx} ${Y - H * k}A${rx} ${ry} 0 0 0 ${X + rx} ${Y - H * k}`} />
          ))}
          <ellipse className="iso-top" cx={X} cy={Y - H} rx={rx} ry={ry} />
        </>
      );
    }

    case "rack":
      return (
        <>
          <Cube {...b} />
          {range(0.35, h - 0.3, 0.5).map((z, i) => (
            <g key={z}>
              <g className="iso-led" style={{ animationDelay: `-${(i * 0.7).toFixed(1)}s` }}>
                <Face className="iso-light" points={onLeft(b, 0.25, w - 0.25, z, z + 0.2)} />
              </g>
              <Face className="iso-light iso-dim" points={onRight(b, 0.25, d - 0.25, z, z + 0.2)} />
            </g>
          ))}
        </>
      );

    case "chip":
      return (
        <>
          <Cube {...b} h={h * 0.6} />
          {range(0.25, w, 0.5).map((x) => (
            <Face key={x} className="iso-light" points={onLeft(b, x - 0.08, x + 0.12, 0, h * 0.6)} />
          ))}
          <g className="iso-amber iso-core">
            <Cube x={b.x + w * 0.2} y={b.y + d * 0.2} w={w * 0.6} d={d * 0.6} h={h * 0.4} z={h * 0.6} />
          </g>
        </>
      );

    case "screen":
      return (
        <>
          <Cube {...b} />
          <Face className="iso-glass" points={onLeft(b, 0.15, w - 0.15, 0.2, h - 0.2)} />
          <Face className="iso-msg" points={onLeft(b, 1.5, w - 0.35, 1.55, 2.05)} />
          <Face className="iso-msg iso-reply" points={onLeft(b, 0.35, 2.5, 0.85, 1.35)} />
          <Face className="iso-field" points={onLeft(b, 0.35, w - 0.35, 0.35, 0.6)} />
        </>
      );
  }
}
