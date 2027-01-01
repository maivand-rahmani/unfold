import { Art, mono } from "../../shared/visual/cover-art";

/** A write reaches two of three replicas: enough for a quorum of two. */
export function Cover() {
  return (
    <Art ground="#101c19" viewBox="0 0 600 500" fontFamily={mono}>
      {[70, 140, 210, 280].map((radius) => (
        <circle key={radius} cx="120" cy="250" r={radius} fill="none" stroke="#2f5247" />
      ))}
      <path d="M120 250 410 80M120 250h350" stroke="#9ff0c4" strokeWidth="5" />
      <path d="M120 250 410 420" stroke="#8a7a6c" strokeWidth="4" strokeDasharray="8 12" />
      <circle cx="120" cy="250" r="30" fill="#fff4df" />
      {[
        [410, 80, "A", true],
        [470, 250, "B", true],
        [410, 420, "C", false],
      ].map(([x, y, name, up]) => (
        <g key={String(name)} transform={`translate(${x} ${y})`}>
          <rect x="-40" y="-40" width="80" height="80" fill={up ? "#9ff0c4" : "#101c19"} stroke={up ? "#9ff0c4" : "#8a7a6c"} strokeWidth="4" />
          <text y="12" textAnchor="middle" fontSize="34" fill={up ? "#101c19" : "#8a7a6c"}>
            {name}
          </text>
        </g>
      ))}
      <text x="30" y="468" fontSize="22" fill="#9ff0c4">
        2 of 3 answered
      </text>
    </Art>
  );
}

/** The drawing's own width / height, so it can be hung uncropped. */
export const proportion = 600 / 500;

/** The lesson's landmark on the Atlas. */
export const glyph = (
    <>
      <path d="M0-26-28 20h56z" strokeDasharray="5 5" />
      {[[0, -26], [-28, 20], [28, 20]].map(([x, y]) => (
        <rect key={x} x={x - 11} y={y - 13} width="22" height="26" className="fill" />
      ))}
    </>
);
