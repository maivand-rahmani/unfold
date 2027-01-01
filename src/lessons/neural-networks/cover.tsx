import { Art } from "../../shared/visual/cover-art";

/** A two-input network: line weight is the strength of each connection. */
export function Cover() {
  const edges = [
    [90, 140, 270, 140, 14, "#ffe0d0"],
    [90, 360, 270, 140, 7, "#ffe0d0"],
    [90, 140, 270, 360, 7, "#35101f"],
    [90, 360, 270, 360, 7, "#ffe0d0"],
    [270, 140, 420, 250, 7, "#ffe0d0"],
    [270, 360, 420, 250, 7, "#35101f"],
  ] as const;
  return (
    <Art ground="#b23a68" viewBox="0 0 500 500">
      {edges.map(([x1, y1, x2, y2, width, color], i) => (
        <path key={i} d={`M${x1} ${y1}L${x2} ${y2}`} stroke={color} strokeWidth={width} />
      ))}
      {[
        [90, 140, 34],
        [90, 360, 34],
        [270, 140, 46],
        [270, 360, 46],
        [420, 250, 54],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={i === 4 ? "#ffd25a" : "#fff4ec"} />
      ))}
    </Art>
  );
}

/** The drawing's own width / height, so it can be hung uncropped. */
export const proportion = 1;

/** The lesson's landmark on the Atlas. */
export const glyph = (
    <>
      {[-24, 0, 24].flatMap((a) =>
        [-13, 13].map((b) => <path key={`${a},${b}`} d={`M-28 ${a}L6 ${b}L32 0`} />),
      )}
      {[-24, 0, 24].map((y) => (
        <circle key={y} cx="-28" cy={y} r="7" className="fill" />
      ))}
      <circle cx="6" cy="-13" r="7" className="fill" />
      <circle cx="6" cy="13" r="7" className="fill" />
      <circle cx="32" r="8" className="fill" />
    </>
);
