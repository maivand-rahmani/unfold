import { Art, mono } from "../../shared/visual/cover-art";

/** Two branches leave one commit and meet again in a merge. */
export function Cover() {
  return (
    <Art ground="#f1ece2" viewBox="0 0 400 600" fontFamily={mono}>
      <g fill="none" strokeWidth="14">
        <path d="M130 555V75" stroke="#1d1a17" />
        <path d="M130 455C130 390 280 405 280 335V235C280 170 130 185 130 130" stroke="#d2452b" />
      </g>
      {[
        [130, 535, "a1f"],
        [130, 455, "9c2"],
        [280, 335, "d07"],
        [280, 240, "e5b"],
        [130, 280, "4aa"],
        [130, 130, "merge"],
      ].map(([x, y, name]) => (
        <g key={name}>
          <circle
            cx={x}
            cy={y}
            r={name === "merge" ? 30 : 22}
            fill="#f1ece2"
            stroke={x === 280 ? "#d2452b" : "#1d1a17"}
            strokeWidth="9"
          />
          <text x={x === 280 ? 322 : 82} y={Number(y) + 6} textAnchor={x === 280 ? "start" : "end"} fontSize="18" fill="#1d1a17">
            {name}
          </text>
        </g>
      ))}
    </Art>
  );
}

/** The drawing's own width / height, so it can be hung uncropped. */
export const proportion = 400 / 600;

/** The lesson's landmark on the Atlas. */
export const glyph = (
    <>
      <path d="M-12 34V-34M-12 14C-12 0 18 6 18-8S-12-14-12-28" />
      {[[-12, 30], [-12, 10], [18, -8], [-12, -30]].map(([x, y]) => (
        <circle key={`${x},${y}`} cx={x} cy={y} r="8" className="fill" />
      ))}
    </>
);
