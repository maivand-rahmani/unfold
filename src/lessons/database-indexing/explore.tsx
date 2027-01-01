"use client";
import { useMemo, useState } from "react";
import {
  createIndex,
  insert,
  levels,
  lookup,
  records,
  scanTable,
  type Node,
  type Split,
} from "./model";
import { frame, layout, whole } from "./layout";
import { Stage } from "./stage";
import { useWrap } from "./use-wrap";
import styles from "./lesson.module.css";

/** The key range that each child of a branch page is responsible for. */
function ranges({ keys }: Node) {
  return [
    `below ${keys[0]}`,
    ...keys.slice(1).map((high, i) => `${keys[i]} to ${high - 1}`),
    `${keys.at(-1)} and up`,
  ];
}

const describe = (split: Split) =>
  split.kind === "leaf"
    ? `Leaf ${split.from} was full, so it split. ${split.to} took the upper keys and ${split.separator} was copied up.`
    : `Branch ${split.from} was full, so it split. ${split.separator} moved up and ${split.to} took the upper children.`;

export function Explore() {
  const [size, setSize] = useState(24);
  const [added, setAdded] = useState<number[]>([]);
  const [query, setQuery] = useState(38);
  const [depth, setDepth] = useState(1);
  const [zoom, setZoom] = useState(true);
  const [feedback, setFeedback] = useState("");
  const [draft, setDraft] = useState("7");
  const [written, setWritten] = useState<{ note: string; pages: string[] }>();

  const keys = useMemo(() => [...records(size), ...added], [size, added]);
  const index = useMemo(() => createIndex(keys), [keys]);
  const wrap = useWrap();
  const plan = useMemo(() => layout(index, keys, wrap), [index, keys, wrap]);
  const { steps, found } = lookup(index.root, query);
  const shown = steps.slice(0, depth);
  const here = shown.at(-1)!.node;
  const done = depth >= steps.length;
  const scan = scanTable(keys, query);
  const height = levels(index.root).length;

  const restart = () => {
    setDepth(1);
    setFeedback("");
  };
  const choose = (choice: number) => {
    const right = steps[depth - 1].choice!;
    if (choice !== right) {
      setFeedback(
        `Not that one. Any ${query} has to be in the child for ${ranges(here)[right]}.`,
      );
      return;
    }
    setFeedback(
      `Yes. ${query} falls in ${ranges(here)[right]}, so the other ${here.children.length - 1} ${here.children.length === 2 ? "branch is" : "branches are"} never read.`,
    );
    setDepth(depth + 1);
  };
  const explain = (node: Node) => {
    const at = shown.findIndex((step) => step.node.id === node.id);
    if (at < 0) {
      setFeedback(
        `${node.id} has not been read. ${done ? "The separators above it showed it cannot hold the key." : "The search has not reached that level."}`,
      );
      return;
    }
    setFeedback(
      at === 0
        ? `${node.id} is the root. Every search starts here.`
        : `${node.id} was read because ${query} falls in ${ranges(shown[at - 1].node)[shown[at - 1].choice!]} on the page above.`,
    );
  };

  const addKey = () => {
    const key = Number(draft);
    if (!Number.isInteger(key) || key < 0 || key > 999) {
      setWritten({ note: "Use a whole number from 0 to 999.", pages: [] });
      return;
    }
    if (keys.includes(key)) {
      setWritten({
        note: `${key} is already there. Keys in this index are unique.`,
        pages: [],
      });
      return;
    }
    const result = insert(index, key);
    const target = lookup(result.index.root, key).steps.at(-1)!.node.id;
    setAdded([...added, key]);
    setQuery(key);
    setDraft(String(key + 2));
    restart();
    setZoom(false);
    setWritten({
      note: result.splits.length
        ? `Inserted ${key}. ${result.splits.map(describe).join(" ")}${result.newRoot ? " The root split, so the tree grew one level." : ""}`
        : `Inserted ${key}. Its leaf had room, so no page split.`,
      pages: [target, ...result.splits.flatMap((s) => [s.from, s.to])],
    });
  };

  const camera = zoom
    ? frame([plan.nodes.get(here.id)!], 110)
    : whole(plan);
  const path = shown.map((step) => step.node.id);

  return (
    <div>
      <div className={styles.parameters}>
        <label>
          Rows
          <select
            value={size}
            onChange={(event) => {
              setSize(Number(event.target.value));
              setAdded([]);
              setWritten(undefined);
              restart();
            }}
          >
            {[16, 24, 32, 64].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
        <label>
          Query key
          <input
            type="number"
            min={0}
            max={999}
            value={query}
            onChange={(event) => {
              setQuery(event.currentTarget.valueAsNumber || 0);
              setWritten(undefined);
              restart();
            }}
          />
        </label>
        <button aria-pressed={!zoom} onClick={() => setZoom(!zoom)}>
          Whole tree
        </button>
      </div>
      <div className={styles.screen}>
        <Stage
          plan={plan}
          state={{
            camera,
            tree: 1,
            scanned: 0,
            path,
            ruledOut: new Set(),
            query,
            pointer: done,
            fresh: new Set(written?.pages),
          }}
          label={`B+ tree of height ${height}. Pages read: ${path.join(", ")}.`}
          onPick={explain}
        />
      </div>
      <div className={styles.predict}>
        {done ? (
          <p className={styles.verdict}>
            {found
              ? `Match found: ${query} is in leaf ${here.id}.`
              : `Key absent: leaf ${here.id} is the only place ${query} could be.`}
          </p>
        ) : (
          <>
            <p>
              This page holds {here.keys.join(" · ")}. Where would {query} be?
            </p>
            <div>
              {ranges(here).map((range, i) => (
                <button key={range} onClick={() => choose(i)}>
                  {range}
                </button>
              ))}
            </div>
          </>
        )}
        <div>
          {!done && (
            <button onClick={() => setDepth(steps.length)}>Show path</button>
          )}
          {depth > 1 && <button onClick={restart}>Start again</button>}
        </div>
        <p role="status">{feedback}</p>
      </div>
      {done && (
        <div className={styles.metrics}>
          <span>
            <b>{scan.reads}</b> scan pages
          </span>
          <span>
            <b>{steps.length}</b> index pages + <b>{Number(found)}</b> table
          </span>
          <span>
            <b>{plan.rows.flat().length}</b> index pages stored
          </span>
        </div>
      )}
      <form
        className={styles.insert}
        onSubmit={(event) => {
          event.preventDefault();
          addKey();
        }}
      >
        <label>
          New key
          <input
            type="number"
            min={0}
            max={999}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
        </label>
        <button type="submit">Insert</button>
        <p aria-live="polite">{written?.note}</p>
      </form>
    </div>
  );
}
