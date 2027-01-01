/** The Watch film. Every frame is a pure function of the playhead. */
import { createIndex, keysUnder, lookup, records } from "./model";
import { frame, layout, whole, type Rect } from "./layout";
import type { StageState } from "./stage";

export const QUERY = 38;
const keys = records(24);
const index = createIndex(keys);
const blank: Omit<StageState, "camera"> = {
  tree: 1,
  scanned: 0,
  path: [],
  ruledOut: new Set(),
  query: QUERY,
  pointer: false,
};

export type Shot = {
  title: string;
  caption: string;
  seconds: number;
  camera: Rect;
  state: (progress: number) => Partial<StageState>;
};

/** The film shot on one arrangement of the world: wide, or folded for a phone. */
export function makeFilm(wrap?: number) {
  const plan = layout(index, keys, wrap);
  const { steps } = lookup(index.root, QUERY);
  const [root, branch, leaf] = steps.map((step) => step.node);
  const path = [root.id, branch.id, leaf.id];
  const skipped = (step: number) =>
    steps[step].node.children
      .filter((_, i) => i !== steps[step].choice)
      .map((child) => child.id);
  const kept = keysUnder(branch).length;

  const tableFrame = frame(
    plan.table.flatMap((page) => [
      { x: page.x + page.w / 2, y: page.y },
      { x: page.x + page.w / 2, y: page.y + 30 },
    ]),
    wrap ? 14 : 50,
  );
  const page = plan.table.find((p) => p.keys.includes(QUERY))!;
  const leafPlace = plan.nodes.get(leaf.id)!;
  const rowFrame = frame(
    [leafPlace, { x: page.x + page.w / 2, y: page.y + 30 }],
    60,
  );

  const shots: Shot[] = [
    {
      title: "The question",
      caption: `Twenty-four rows sit in ${plan.table.length} table pages, in no useful order. We want row ${QUERY}.`,
      seconds: 5,
      camera: tableFrame,
      state: () => ({ tree: 0 }),
    },
    {
      title: "The scan",
      caption:
        "With no index, the database reads page after page. Nothing says there is only one match, so it reads them all.",
      seconds: 7,
      camera: tableFrame,
      state: (p) => ({
        tree: 0,
        scanned: Math.ceil(Math.min(1, p / 0.8) * plan.table.length),
      }),
    },
    {
      title: "A second structure",
      caption:
        "An index is kept beside the table: a sorted tree of keys. The table itself does not move.",
      seconds: 6,
      camera: whole(plan),
      state: (p) => ({ tree: Math.min(1, p / 0.6) }),
    },
    {
      title: "The root",
      caption: `The search starts at one page. Is ${QUERY} below ${root.keys[0]}? Between two separators? Above the last one?`,
      seconds: 6,
      camera: frame([plan.nodes.get(root.id)!], 110),
      state: () => ({ path: [root.id] }),
    },
    {
      title: "A branch ruled out",
      caption: `${QUERY} is at least ${root.keys[steps[0].choice! - 1]} and below ${root.keys[steps[0].choice!]}. One page read leaves ${kept} of ${keys.length} keys to consider.`,
      seconds: 8,
      camera: whole(plan),
      state: (p) => ({
        path: [root.id],
        ruledOut: new Set(p > 0.25 ? skipped(0) : []),
      }),
    },
    {
      title: "Down one level",
      caption: `The same question again, on a smaller range. ${QUERY} is ${QUERY < branch.keys[0] ? "below" : "at least"} ${branch.keys[0]}.`,
      seconds: 6,
      camera: frame([plan.nodes.get(branch.id)!], 110),
      state: () => ({
        path: [root.id, branch.id],
        ruledOut: new Set([...skipped(0), ...skipped(1)]),
      }),
    },
    {
      title: "The leaf",
      caption: `The leaf holds the keys themselves. ${QUERY} is here, with the address of its row.`,
      seconds: 5,
      camera: frame([leafPlace], 70),
      state: () => ({ path, ruledOut: new Set([...skipped(0), ...skipped(1)]) }),
    },
    {
      title: "The row",
      caption: "That address leads to exactly one table page.",
      seconds: 6,
      camera: rowFrame,
      state: () => ({ path, pointer: true }),
    },
    {
      title: "The cost",
      caption: `Same data, same answer: ${plan.table.length} page reads by scanning, ${path.length + 1} through the index. The price is extra pages to store and update.`,
      seconds: 9,
      camera: whole(plan),
      state: () => ({ path, pointer: true }),
    },
  ];
  return { plan, shots };
}

const { shots } = makeFilm();

// Both arrangements share one script, so timing comes from either.
export const DURATION = shots.reduce((sum, shot) => sum + shot.seconds, 0);
export const startOf = (n: number) =>
  shots.slice(0, n).reduce((sum, shot) => sum + shot.seconds, 0);
export const shotAt = (time: number) => {
  let n = 0;
  while (n < shots.length - 1 && time >= startOf(n + 1)) n++;
  return n;
};

const CAMERA_SECONDS = 1.6;

export function filmState(shots: Shot[], time: number): StageState {
  const n = shotAt(time);
  const shot = shots[n];
  const local = time - startOf(n);
  const t = Math.min(1, local / CAMERA_SECONDS);
  const eased = t * t * (3 - 2 * t);
  const from = shots[Math.max(0, n - 1)].camera;
  const mix = (a: number, b: number) => a + (b - a) * eased;
  return {
    ...blank,
    ...shot.state(local / shot.seconds),
    camera: {
      x: mix(from.x, shot.camera.x),
      y: mix(from.y, shot.camera.y),
      w: mix(from.w, shot.camera.w),
      h: mix(from.h, shot.camera.h),
    },
  };
}
