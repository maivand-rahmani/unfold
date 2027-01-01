import { count, Art } from "../../shared/visual/cover-art";

/** Every row is one pass of bubble sort, so the order settles downwards. */
export function Cover() {
  const values = [9, 4, 12, 1, 7, 14, 3, 11, 6, 2, 13, 8, 5, 10];
  const rows = [[...values]];
  for (let end = values.length - 1; end > 0; end--) {
    for (let i = 0; i < end; i++)
      if (values[i] > values[i + 1])
        [values[i], values[i + 1]] = [values[i + 1], values[i]];
    rows.push([...values]);
  }
  return (
    <Art ground="#f2e3c6" viewBox="0 0 700 500">
      {rows.map((row, y) =>
        row.map((value, x) => (
          <rect
            key={`${x}-${y}`}
            x={x * 50 + 2}
            y={y * 35.7 + 2}
            width="46"
            height="31.7"
            fill={`hsl(${8 + value * 2.4} 68% ${80 - value * 4.3}%)`}
          />
        )),
      )}
    </Art>
  );
}

/** The drawing's own width / height, so it can be hung uncropped. */
export const proportion = 700 / 500;

/** The lesson's landmark on the Atlas. */
export const glyph = (
    <>
      {count(5).map((i) => (
        <rect key={i} x={-34 + i * 15} y={22 - (i + 1) * 12} width="9" height={(i + 1) * 12} className="fill" />
      ))}
      <path d="M-38 24h76" />
    </>
);
