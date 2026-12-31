/** A small B+ tree over unique keys, with the page reads each access path costs. */
/** Table rows are wider than index entries, so fewer of them fit on a page. */
export const ROWS_PER_PAGE = 2;
export const MAX_KEYS = 4;
export const MAX_CHILDREN = 4;

export type Node = { id: string; keys: number[]; children: Node[] };
export type Index = { root: Node; created: number };
export type Split = {
  /** The page that overflowed and the new page that took its upper half. */
  from: string;
  to: string;
  kind: "leaf" | "branch";
  separator: number;
};
export type Insertion = { index: Index; splits: Split[]; newRoot: boolean };
export type Step = {
  node: Node;
  /** Which child was followed. Undefined on the leaf. */
  choice?: number;
};

/** Even keys in a scrambled but repeatable table order. */
export function records(size: number) {
  return Array.from(
    { length: size },
    (_, i) => (((i * (size - 1) + 5) % size) + 1) * 2,
  );
}

export function tablePages(keys: number[]) {
  return Array.from({ length: Math.ceil(keys.length / ROWS_PER_PAGE) }, (_, i) =>
    keys.slice(i * ROWS_PER_PAGE, (i + 1) * ROWS_PER_PAGE),
  );
}

export const childFor = (node: Node, key: number) => {
  const at = node.keys.findIndex((separator) => key < separator);
  return at === -1 ? node.keys.length : at;
};

export function insert(index: Index, key: number): Insertion {
  let created = index.created;
  const splits: Split[] = [];
  const nextId = () => `P${++created}`;

  function place(node: Node): { node: Node; up?: [number, Node] } {
    if (!node.children.length) {
      if (node.keys.includes(key)) return { node };
      const keys = [...node.keys, key].sort((a, b) => a - b);
      if (keys.length <= MAX_KEYS) return { node: { ...node, keys } };
      const half = Math.ceil(keys.length / 2);
      const right = { id: nextId(), keys: keys.slice(half), children: [] };
      // A leaf split copies the separator up; the key itself stays in the leaf.
      splits.push({
        from: node.id,
        to: right.id,
        kind: "leaf",
        separator: right.keys[0],
      });
      return {
        node: { ...node, keys: keys.slice(0, half) },
        up: [right.keys[0], right],
      };
    }
    const at = childFor(node, key);
    const result = place(node.children[at]);
    const children = node.children.with(at, result.node);
    const keys = [...node.keys];
    if (result.up) {
      keys.splice(at, 0, result.up[0]);
      children.splice(at + 1, 0, result.up[1]);
    }
    if (children.length <= MAX_CHILDREN)
      return { node: { ...node, keys, children } };
    const half = Math.ceil(children.length / 2);
    const separator = keys[half - 1];
    const right = {
      id: nextId(),
      keys: keys.slice(half),
      children: children.slice(half),
    };
    // A branch split moves the separator up instead of copying it.
    splits.push({ from: node.id, to: right.id, kind: "branch", separator });
    return {
      node: {
        ...node,
        keys: keys.slice(0, half - 1),
        children: children.slice(0, half),
      },
      up: [separator, right],
    };
  }

  const { node, up } = place(index.root);
  const root = up
    ? { id: nextId(), keys: [up[0]], children: [node, up[1]] }
    : node;
  return { index: { root, created }, splits, newRoot: Boolean(up) };
}

export function createIndex(keys: number[]): Index {
  return keys.reduce<Index>(
    (index, key) => insert(index, key).index,
    { root: { id: "P1", keys: [], children: [] }, created: 1 },
  );
}

export function levels(root: Node) {
  const rows = [[root]];
  while (rows.at(-1)![0].children.length)
    rows.push(rows.at(-1)!.flatMap((node) => node.children));
  return rows;
}

export function lookup(root: Node, key: number) {
  const steps: Step[] = [];
  let node = root;
  while (node.children.length) {
    const choice = childFor(node, key);
    steps.push({ node, choice });
    node = node.children[choice];
  }
  steps.push({ node });
  return { steps, found: node.keys.includes(key) };
}

export function keysUnder(node: Node): number[] {
  return node.children.length ? node.children.flatMap(keysUnder) : node.keys;
}

/** With no index nothing promises the key is unique, so every page is read. */
export function scanTable(keys: number[], key: number) {
  const pages = tablePages(keys);
  return { pages, reads: pages.length, found: keys.includes(key) };
}

/**
 * Page reads for `key BETWEEN low AND high`, assuming nothing is cached and each
 * matching row costs one table page visit.
 */
export function rangeCost(
  index: Index,
  keys: number[],
  low: number,
  high: number,
) {
  const rows = levels(index.root);
  const leaves = rows.at(-1)!;
  const first = lookup(index.root, low).steps.at(-1)!.node;
  const last = lookup(index.root, high).steps.at(-1)!.node;
  const matches = keys.filter((key) => key >= low && key <= high).length;
  const extraLeaves = leaves.indexOf(last) - leaves.indexOf(first);
  return {
    matches,
    index: rows.length + extraLeaves + matches,
    scan: tablePages(keys).length,
  };
}
