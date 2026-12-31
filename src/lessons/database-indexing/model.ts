export type Page = { id: string; keys: number[]; children: Page[] };

function groups<T>(items: T[], width: number): T[][] {
  return Array.from({ length: Math.ceil(items.length / width) }, (_, index) =>
    items.slice(index * width, (index + 1) * width),
  );
}

export function records(size: number) {
  return Array.from(
    { length: size },
    (_, index) => (((index * (size - 1)) % size) + 1) * 2,
  );
}

export function buildIndex(keys: number[]) {
  let levels = [
    groups(
      [...keys].sort((a, b) => a - b),
      4,
    ).map((keys, index): Page => ({
      id: `L${index + 1}`,
      keys,
      children: [],
    })),
  ];
  while (levels[0].length > 1) {
    const level = levels.length;
    levels = [
      groups(levels[0], 4).map((children, index) => ({
        id: `I${level}.${index + 1}`,
        keys: children.slice(1).map(firstKey),
        children,
      })),
      ...levels,
    ];
  }
  return levels;
}

function firstKey(page: Page): number {
  return page.children.length ? firstKey(page.children[0]) : page.keys[0];
}

export function lookupIndex(root: Page, key: number) {
  const visited = [root.id];
  let page = root;
  while (page.children.length) {
    const boundary = page.keys.findIndex((separator) => key < separator);
    page = page.children[boundary === -1 ? page.keys.length : boundary];
    visited.push(page.id);
  }
  return { visited, found: page.keys.includes(key) };
}

export function scanTable(keys: number[], key: number) {
  const pages = groups(keys, 4);
  const match = pages.findIndex((page) => page.includes(key));
  return {
    pages,
    reads: match === -1 ? pages.length : match + 1,
    found: match !== -1,
  };
}
