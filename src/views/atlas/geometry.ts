/** Coastlines and roads, computed once from the atlas content. */
import { isles, places } from "@/content/atlas";

type Point = [number, number];

/** A closed, smooth and repeatable coastline around a rough ellipse. */
export function coast({ x, y, rx, ry, seed }: (typeof isles)[number]) {
  const points: Point[] = Array.from({ length: 72 }, (_, i) => {
    const a = (i / 72) * Math.PI * 2;
    const wobble =
      1 +
      0.07 * Math.sin(3 * a + seed) +
      0.05 * Math.sin(5 * a + seed * 2.3) +
      0.035 * Math.sin(9 * a + seed * 4.1) +
      0.02 * Math.sin(17 * a + seed * 1.7);
    return [x + Math.cos(a) * rx * wobble, y + Math.sin(a) * ry * wobble];
  });
  const mid = (a: Point, b: Point) => `${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2}`;
  return (
    `M${mid(points.at(-1)!, points[0])}` +
    points
      .map((p, i) => `Q${p[0]} ${p[1]} ${mid(p, points[(i + 1) % points.length])}`)
      .join("") +
    "Z"
  );
}

const landOf = ({ x, y }: { x: number; y: number }) =>
  isles.findIndex((i) => ((x - i.x) / i.rx) ** 2 + ((y - i.y) / i.ry) ** 2 <= 1);

/** A gently bowed line between two places. Over water it is a sea lane. */
export function road(from: string, to: string) {
  const a = places[from];
  const b = places[to];
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const bow = 0.12;
  return {
    d: `M${a.x} ${a.y}Q${(a.x + b.x) / 2 - dy * bow} ${(a.y + b.y) / 2 + dx * bow} ${b.x} ${b.y}`,
    sea: landOf(a) !== landOf(b),
  };
}
