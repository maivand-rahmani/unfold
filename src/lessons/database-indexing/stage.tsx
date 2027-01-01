import { useEffect, useRef, useState } from "react";
import { keysUnder, type Node } from "./model";
import {
  NODE_HEIGHT,
  NODE_WIDTH,
  PAGE_HEIGHT,
  SLOT,
  type Layout,
  type Rect,
} from "./layout";
import styles from "./lesson.module.css";

export type StageState = {
  camera: Rect;
  /** 0 hides the index, 1 shows it fully. */
  tree: number;
  /** Table pages read by a sequential scan. */
  scanned: number;
  /** Index pages read so far, root first. */
  path: string[];
  /** Pages whose whole subtree the search no longer needs. */
  ruledOut: Set<string>;
  query: number | null;
  /** Follow the leaf entry down to its row. */
  pointer: boolean;
  fresh?: Set<string>;
};

export function Stage({
  plan,
  state,
  label,
  onPick,
}: {
  plan: Layout;
  state: StageState;
  label: string;
  onPick?: (node: Node) => void;
}) {
  const { camera, path, query, ruledOut } = state;
  const svg = useRef<SVGSVGElement>(null);
  const [box, setBox] = useState<{ width: number; height: number }>();
  useEffect(() => {
    const watch = new ResizeObserver(([entry]) => setBox(entry.contentRect));
    watch.observe(svg.current!);
    return () => watch.disconnect();
  }, []);
  // Screen pixels per map unit. When keys would be too small to read, only the
  // pages on the path keep them, drawn larger; the rest show the tree's shape.
  const scale = box
    ? Math.min(box.width / camera.w, box.height / camera.h)
    : 1;
  const small = scale < 0.65;
  const magnify = small ? Math.min(3, 0.75 / scale) : 1;
  const gone = new Set<number>();
  const faded = new Set<string>();
  const fade = (node: Node) => {
    faded.add(node.id);
    node.children.forEach(fade);
  };
  for (const node of plan.rows.flat())
    if (ruledOut.has(node.id)) {
      fade(node);
      keysUnder(node).forEach((key) => gone.add(key));
    }

  const leaf = plan.rows.at(-1)!.find((node) => path.includes(node.id));
  const page = plan.table.findIndex((p) => p.keys.includes(query ?? NaN));
  const slot = leaf?.keys.indexOf(query ?? NaN) ?? -1;
  const found = state.pointer && slot >= 0 && page >= 0;

  return (
    <svg
      ref={svg}
      className={styles.stage}
      viewBox={`${camera.x} ${camera.y} ${camera.w} ${camera.h}`}
      role="img"
      aria-label={label}
    >
      <g opacity={state.tree}>
        {plan.rows.flat().flatMap((node) =>
          node.children.map((child, i) => {
            const from = plan.nodes.get(node.id)!;
            const to = plan.nodes.get(child.id)!;
            const x = from.x - NODE_WIDTH / 2 + i * (NODE_WIDTH / 3);
            const taken = path.includes(node.id) && path.includes(child.id);
            return (
              <path
                key={child.id}
                d={`M${x} ${from.y + NODE_HEIGHT}C${x} ${from.y + 74},${to.x} ${to.y - 44},${to.x} ${to.y}`}
                className={taken ? styles.taken : styles.edge}
                opacity={faded.has(child.id) ? 0.15 : 1}
              />
            );
          }),
        )}
        {[...plan.rows.flat()]
          // Pages on the path are drawn last, so a magnified one stays on top.
          .sort((a, b) => Number(path.includes(a.id)) - Number(path.includes(b.id)))
          .map((node) => {
          const { x, y } = plan.nodes.get(node.id)!;
          const read = path.includes(node.id);
          const grow = read ? magnify : 1;
          const half = (NODE_WIDTH / 2) * grow;
          // A magnified page near an edge is nudged back into the picture.
          const centre =
            grow > 1
              ? Math.min(Math.max(x, camera.x + half), camera.x + camera.w - half)
              : x;
          const isLeaf = !node.children.length;
          return (
            <g
              key={node.id}
              transform={`translate(${centre - half} ${y}) scale(${grow})`}
              opacity={faded.has(node.id) ? 0.16 : 1}
              data-read={path.includes(node.id)}
              data-fresh={state.fresh?.has(node.id)}
              data-pickable={Boolean(onPick)}
              className={styles.node}
              onClick={onPick && (() => onPick(node))}
            >
              <rect width={NODE_WIDTH} height={NODE_HEIGHT} rx="3" />
              {[1, 2, 3].map((n) => (
                <path key={n} d={`M${n * SLOT} 0v${NODE_HEIGHT}`} />
              ))}
              {(!small || read) && node.keys.map((key, i) => (
                <text
                  key={key}
                  x={i * SLOT + SLOT / 2}
                  y="20"
                  data-hit={isLeaf && key === query && path.includes(node.id)}
                >
                  {key}
                </text>
              ))}
            </g>
          );
        })}
      </g>
      {found && (
        <path
          className={styles.pointer}
          d={`M${plan.nodes.get(leaf!.id)!.x - NODE_WIDTH / 2 + slot * SLOT + SLOT / 2} ${plan.nodes.get(leaf!.id)!.y + NODE_HEIGHT}C${plan.nodes.get(leaf!.id)!.x} ${plan.table[page].y - 30},${plan.table[page].x + plan.table[page].w / 2} ${plan.table[page].y - 50},${plan.table[page].x + plan.table[page].w / 2} ${plan.table[page].y}`}
        />
      )}
      {plan.table.map((p, n) => (
        <g
          key={n}
          transform={`translate(${p.x} ${p.y})`}
          className={styles.page}
          data-read={n < state.scanned || (found && n === page)}
        >
          <rect width={p.w} height={PAGE_HEIGHT} rx="3" />
          {!small && p.keys.map((key, row) => (
            <text
              key={key}
              x={p.w / 2}
              y={25 + row * 24}
              opacity={gone.has(key) ? 0.2 : 1}
              data-hit={key === query && (n < state.scanned || found)}
            >
              row {key}
            </text>
          ))}
        </g>
      ))}
    </svg>
  );
}
