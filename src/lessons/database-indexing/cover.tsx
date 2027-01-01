import { Art, count, mono } from "../../shared/visual/cover-art";

/** A B+ tree: keys lead down to linked leaf pages, and one path is lit. */
export function Cover() {
  const page = (x: number, y: number, keys: number[], lit: number) => (
    <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
      {keys.map((key, index) => (
        <g key={key} transform={`translate(${index * 34} 0)`}>
          <rect
            width="34"
            height="44"
            fill={index === lit ? "#ffd25a" : "#f4ead8"}
            stroke="#173a34"
            strokeWidth="2"
          />
          <text x="17" y="28" textAnchor="middle" fontSize="15" fill="#14211e">
            {key}
          </text>
        </g>
      ))}
    </g>
  );
  return (
    <Art ground="#173a34" viewBox="0 0 800 560" fontFamily={mono}>
      <g fill="none" stroke="#5f8b7d" strokeWidth="2">
        <path d="M383 124 162 228M417 124 638 228" />
        <path d="M145 272 85 388M179 272 249 388M621 272 551 388M655 272 715 388" />
      </g>
      <path
        d="M417 124 638 228M621 272 551 388"
        fill="none"
        stroke="#ffd25a"
        strokeWidth="7"
      />
      {page(383, 80, [40], 0)}
      {page(145, 228, [21], -1)}
      {page(621, 228, [55], 0)}
      {page(34, 388, [8, 12, 15], -1)}
      {page(198, 388, [21, 27, 33], -1)}
      {page(500, 388, [44, 47, 52], 1)}
      {page(664, 388, [55, 58, 61], -1)}
      <path
        d="M136 410h62M300 410h200M602 410h62"
        stroke="#f4ead8"
        strokeWidth="2"
        strokeDasharray="3 5"
      />
      {count(44).map((index) => (
        <rect
          key={index}
          x={36 + index * 16.6}
          y="478"
          width="11"
          height="42"
          fill={index === 31 ? "#ffd25a" : "#4c7568"}
        />
      ))}
      <path d="M551 432v40" stroke="#ffd25a" strokeWidth="3" />
    </Art>
  );
}

/** The drawing's own width / height, so it can be hung uncropped. */
export const proportion = 800 / 560;

/** The lesson's landmark on the Atlas. */
export const glyph = (
    <>
      <ellipse cy="-24" rx="30" ry="11" className="fill" />
      <path d="M-30-24v46c0 6 13 11 30 11s30-5 30-11v-46M-30-1c0 6 13 11 30 11s30-5 30-11" />
    </>
);
