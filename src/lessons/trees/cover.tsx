import { Art, mono } from "../../shared/visual/cover-art";

/** The same five keys in two insertion orders: a bush and a stick. */
export function Cover() {
  const bushy = [
    [130, 110, 8],
    [70, 230, 4],
    [190, 230, 12],
    [40, 350, 2],
    [100, 350, 6],
  ];
  const stick = [2, 4, 6, 8, 12].map((key, i) => [300 + i * 44, 80 + i * 90, key]);
  return (
    <Art ground="#dfe6c8" viewBox="0 0 520 520" fontFamily={mono}>
      <path
        d="M130 110 70 230 40 350M130 110l60 120M70 230l30 120"
        fill="none"
        stroke="#24482c"
        strokeWidth="5"
      />
      <path
        d={`M${stick.map(([x, y]) => `${x} ${y}`).join("L")}`}
        fill="none"
        stroke="#c4502c"
        strokeWidth="5"
      />
      {[...bushy, ...stick].map(([x, y, key], index) => (
        <g key={index}>
          <circle cx={x} cy={y} r="25" fill={index < 5 ? "#24482c" : "#c4502c"} />
          <text x={x} y={y + 7} textAnchor="middle" fontSize="20" fill="#f6f3e4">
            {key}
          </text>
        </g>
      ))}
      <path d="M25 470h465" stroke="#24482c" strokeDasharray="2 7" />
      <text x="40" y="500" fontSize="17" fill="#24482c">
        same keys, different shape
      </text>
    </Art>
  );
}

/** The drawing's own width / height, so it can be hung uncropped. */
export const proportion = 1;

/** The lesson's landmark on the Atlas. */
export const glyph = (
    <>
      <path d="M0-28-20 0M0-28 20 0M-20 0-31 28M-20 0-9 28M20 0 9 28M20 0 31 28" />
      {[[0, -28], [-20, 0], [20, 0], [-31, 28], [-9, 28], [9, 28], [31, 28]].map(([x, y]) => (
        <circle key={`${x},${y}`} cx={x} cy={y} r="7" className="fill" />
      ))}
    </>
);
