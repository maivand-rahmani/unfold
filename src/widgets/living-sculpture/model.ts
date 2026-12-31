/**
 * One set of 63 elements, arranged three ways. Element `i` is the same object in
 * every form, so a visitor can follow the marked one through the transformation.
 */
export type Point = readonly [number, number, number];
export type Link = readonly [number, number];
export type FormId = "memory" | "tree" | "network";
export type Form = {
  id: FormId;
  positions: Point[];
  links: Link[];
  /** Elements visited to reach the marked one, in order. */
  route: number[];
};

export const COUNT = 63;
export const MARKED = 44;
const COLUMNS = 9;

const ids = Array.from({ length: COUNT }, (_, i) => i);

function memory(): Form {
  const rows = COUNT / COLUMNS;
  return {
    id: "memory",
    positions: ids.map((i) => [
      ((i % COLUMNS) - (COLUMNS - 1) / 2) * 1.02,
      ((rows - 1) / 2 - Math.floor(i / COLUMNS)) * 0.9,
      0,
    ]),
    links: [],
    route: [MARKED],
  };
}

const parent = (i: number) => (i - 1) >> 1;

function tree(): Form {
  const positions = ids.map((i): Point => {
    const depth = Math.floor(Math.log2(i + 1));
    const across = (i + 1 - 2 ** depth + 0.5) / 2 ** depth - 0.5;
    const x = across * 10.6;
    return [x, 2.9 - depth * 1.16, 0.9 - x * x * 0.07];
  });
  const route = [MARKED];
  while (route[0] > 0) route.unshift(parent(route[0]));
  return {
    id: "tree",
    positions,
    links: ids.slice(1).map((i) => [parent(i), i]),
    route,
  };
}

const distance = (a: Point, b: Point) =>
  Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

/** Breadth-first route with the fewest hops. */
export function shortestRoute(links: Link[], from: number, to: number) {
  const previous = new Map<number, number>([[from, from]]);
  const queue = [from];
  for (const node of queue) {
    for (const [a, b] of links) {
      const next = a === node ? b : b === node ? a : undefined;
      if (next === undefined || previous.has(next)) continue;
      previous.set(next, node);
      queue.push(next);
    }
  }
  if (!previous.has(to)) return [];
  const route = [to];
  while (route[0] !== from) route.unshift(previous.get(route[0])!);
  return route;
}

function network(): Form {
  const golden = Math.PI * (3 - Math.sqrt(5));
  // A multiplicative shuffle keeps neighbouring ids apart on the sphere.
  const positions = ids.map((i): Point => {
    const slot = (i * 25) % COUNT;
    const y = 1 - (2 * (slot + 0.5)) / COUNT;
    const ring = Math.sqrt(1 - y * y);
    const radius = 3.25 + 0.45 * Math.sin(slot * 7.3);
    return [
      Math.cos(slot * golden) * ring * radius * 1.3,
      y * radius,
      Math.sin(slot * golden) * ring * radius,
    ];
  });
  const seen = new Set<string>();
  const links: Link[] = [];
  for (const i of ids) {
    const nearest = ids
      .filter((j) => j !== i)
      .sort(
        (a, b) =>
          distance(positions[i], positions[a]) -
          distance(positions[i], positions[b]),
      )
      .slice(0, 3);
    for (const j of nearest) {
      const key = `${Math.min(i, j)}-${Math.max(i, j)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      links.push([i, j]);
    }
  }
  return {
    id: "network",
    positions,
    links,
    route: shortestRoute(links, 0, MARKED),
  };
}

export const forms: Form[] = [memory(), tree(), network()];
