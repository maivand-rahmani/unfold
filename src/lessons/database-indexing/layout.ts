/** Where every page sits in the one world that all shots are filmed in. */
import { levels, tablePages, type Index } from "./model";

export const SLOT = 30;
export const NODE_WIDTH = SLOT * 4;
export const NODE_HEIGHT = 30;
export const PAGE_WIDTH = 92;
export const PAGE_HEIGHT = 62;
const LEAF_GAP = 18;
const LEVEL_GAP = 108;

export type Place = { x: number; y: number };
export type Rect = { x: number; y: number; w: number; h: number };

/** `wrap` is how many table pages fit in a row; a phone needs the table folded. */
export function layout(index: Index, keys: number[], wrap?: number) {
  const rows = levels(index.root);
  const leaves = rows.at(-1)!;
  const width = leaves.length * (NODE_WIDTH + LEAF_GAP) - LEAF_GAP;
  const nodes = new Map<string, Place>();
  leaves.forEach((leaf, i) =>
    nodes.set(leaf.id, {
      x: i * (NODE_WIDTH + LEAF_GAP) + NODE_WIDTH / 2,
      y: (rows.length - 1) * LEVEL_GAP,
    }),
  );
  for (let depth = rows.length - 2; depth >= 0; depth--) {
    for (const node of rows[depth]) {
      const first = nodes.get(node.children[0].id)!;
      const last = nodes.get(node.children.at(-1)!.id)!;
      nodes.set(node.id, { x: (first.x + last.x) / 2, y: depth * LEVEL_GAP });
    }
  }
  const tableTop = (rows.length - 1) * LEVEL_GAP + 120;
  const pages = tablePages(keys);
  const columns = Math.min(wrap ?? pages.length, pages.length);
  const step = wrap ? PAGE_WIDTH + 8 : width / pages.length;
  const left = (width - step * columns) / 2;
  const table = pages.map((page, i) => ({
    keys: page,
    x: left + step * ((i % columns) + 0.5) - PAGE_WIDTH / 2,
    y: tableTop + Math.floor(i / columns) * (PAGE_HEIGHT + 10),
    w: Math.min(PAGE_WIDTH, step - 6),
  }));
  const height = table.at(-1)!.y + PAGE_HEIGHT;
  return { rows, nodes, table, width, height };
}

export type Layout = ReturnType<typeof layout>;

export function frame(places: Place[], padding = 40): Rect {
  const xs = places.map((place) => place.x);
  const ys = places.map((place) => place.y);
  const x = Math.min(...xs) - NODE_WIDTH / 2 - padding;
  const y = Math.min(...ys) - padding;
  return {
    x,
    y,
    w: Math.max(...xs) + NODE_WIDTH / 2 + padding - x,
    h: Math.max(...ys) + NODE_HEIGHT + padding - y,
  };
}

export const whole = (plan: Layout): Rect => ({
  x: -30,
  y: -30,
  w: plan.width + 60,
  h: plan.height + 60,
});
