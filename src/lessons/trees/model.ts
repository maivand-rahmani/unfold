import {
  choices,
  numbers,
  scene,
  type Exhibition,
  type Frame,
} from "../../shared/exhibition-model.ts";

type Node = { key: number; left?: Node; right?: Node };

export const exhibit: Exhibition = {
  visual: "tree",
  controls: [
    choices("Insertion order", 0, ["8, 4, 12, 2, 6", "2, 4, 6, 8, 12"]),
    numbers("Find key", 6, [2, 6, 7, 12]),
  ],
  frames([order, query]) {
    const keys = order ? [2, 4, 6, 8, 12] : [8, 4, 12, 2, 6];
    const root: Node = { key: keys[0] };
    const frames: Frame[] = [];
    function snapshot(title: string, detail: string, active: number) {
      const cells: [string, number][] = [];
      function visit(node: Node, label: string) {
        cells.push([label, node.key]);
        if (node.left) visit(node.left, `Left of ${node.key}`);
        if (node.right) visit(node.right, `Right of ${node.key}`);
      }
      visit(root, "Root");
      frames.push(
        scene(title, detail, cells, [
          cells.findIndex(([, value]) => value === active),
        ]),
      );
    }
    snapshot("Create the root", `Insert ${root.key} at the root.`, root.key);
    for (const key of keys.slice(1)) {
      let parent = root;
      let direction: "left" | "right" = key < parent.key ? "left" : "right";
      while (parent[direction]) {
        parent = parent[direction]!;
        direction = key < parent.key ? "left" : "right";
      }
      parent[direction] = { key };
      snapshot(
        `Insert ${key}`,
        `Attach ${key} to the ${direction} of ${parent.key}.`,
        key,
      );
    }
    let cursor: Node | undefined = root;
    let visits = 0;
    while (cursor) {
      visits++;
      if (query === cursor.key) {
        snapshot(
          "Found",
          `The search found ${query} after ${visits} node visits.`,
          cursor.key,
        );
        return frames;
      }
      const side: "left" | "right" = query < cursor.key ? "left" : "right";
      snapshot(
        `Visit ${cursor.key}`,
        `Follow the ${side} child in search of ${query}.`,
        cursor.key,
      );
      cursor = cursor[side];
    }
    snapshot(
      "Missing key",
      `An empty child ends the search after ${visits} node visits.`,
      query,
    );
    return frames;
  },
  notes: [
    [
      "The search invariant",
      "Every key in a left subtree is smaller than its parent and every right key is larger in this unique-key model. A comparison can discard an entire subtree.",
    ],
    [
      "Shape determines cost",
      "Search takes time proportional to the path length. Sorted insertion can produce a chain. Self-balancing trees maintain height bounds.",
    ],
  ],
};
