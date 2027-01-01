import { count, Art, mono } from "../../shared/visual/cover-art";
import { attention } from "./model";

/** The lesson's own attention weights for "river bank water". */
export function Cover() {
  const vectors = [
    [1, 0],
    [1, 1],
    [2, 0],
  ];
  const tokens = ["river", "bank", "water"];
  const rows = vectors.map((query, position) => attention(query, false, position).weights);
  return (
    <Art ground="#171238" viewBox="0 0 600 600" fontFamily={mono}>
      {tokens.map((token, i) => (
        <g key={token} fontSize="23" fill="#d9d3ff">
          <text x="118" y={208 + i * 140} textAnchor="end">
            {token}
          </text>
          <text x={210 + i * 140} y="108" textAnchor="middle">
            {token}
          </text>
        </g>
      ))}
      {rows.map((weights, row) =>
        weights.map((weight, column) => (
          <g key={`${row}${column}`} transform={`translate(${144 + column * 140} ${134 + row * 140})`}>
            <rect width="132" height="132" fill="#8f7bff" opacity={0.12 + weight * 1.1} />
            <text x="66" y="74" textAnchor="middle" fontSize="23" fill="#fff">
              {weight.toFixed(2)}
            </text>
          </g>
        )),
      )}
    </Art>
  );
}

/** The drawing's own width / height, so it can be hung uncropped. */
export const proportion = 1;

/** The lesson's landmark on the Atlas. */
export const glyph = (
    <>
      {count(16).map((i) => (
        <rect
          key={i}
          x={-34 + (i % 4) * 18}
          y={-34 + Math.floor(i / 4) * 18}
          width="14"
          height="14"
          className={[0, 2, 5, 10, 11, 15].includes(i) ? "fill" : undefined}
        />
      ))}
    </>
);
