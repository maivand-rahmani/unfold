import { Art, mono } from "../../shared/visual/cover-art";

/** factorial(4) calling itself: each frame waits inside the one before. */
export function Cover() {
  return (
    <Art ground="#e9c7cf" viewBox="0 0 400 500" fontFamily={mono}>
      {[4, 3, 2, 1, 0].map((n, depth) => (
        <g key={n}>
          <rect
            x={22 + depth * 36}
            y={22 + depth * 62}
            width={356 - depth * 72}
            height={456 - depth * 86}
            fill={depth % 2 ? "#e9c7cf" : "#6d2540"}
          />
          <text
            x={200}
            y={58 + depth * 62}
            textAnchor="middle"
            fontSize="19"
            fill={depth % 2 ? "#6d2540" : "#fbe9ec"}
          >
            f({n})
          </text>
        </g>
      ))}
    </Art>
  );
}

/** The drawing's own width / height, so it can be hung uncropped. */
export const proportion = 400 / 500;

/** The lesson's landmark on the Atlas. */
export const glyph = (
    <>
      <rect x="-34" y="-34" width="68" height="68" />
      <rect x="-23" y="-23" width="46" height="46" />
      <rect x="-12" y="-12" width="24" height="24" />
      <rect x="-4" y="-4" width="8" height="8" className="fill" />
    </>
);
