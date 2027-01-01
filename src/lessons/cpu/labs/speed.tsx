"use client";
import { useState } from "react";
import { CacheRow, CoreBars, PipelineTable } from "../insets";
import styles from "../lesson.module.css";

const patterns = {
  "One after another": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
  "Every fourth box": [0, 4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44],
  "The same few, again and again": [0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1, 2],
  "Two that fight for one line": [0, 16, 0, 16, 0, 16, 0, 16, 0, 16, 0, 16],
};
type Pattern = keyof typeof patterns;

export function SpeedLab() {
  const [overlapped, setOverlapped] = useState(true);
  const [jumps, setJumps] = useState([false, false, false, false]);
  const [pattern, setPattern] = useState<Pattern>("One after another");
  const [inOrder, setInOrder] = useState(20);

  return (
    <div className={styles.speed}>
      <p className={styles.note}>These are flat on purpose: each is about order and counting, which a table shows better than a picture with depth.</p>
      <section>
        <h2>Pipeline</h2>
        <p>Each instruction needs a tick to be fetched (F), decoded (D) and executed (E). Make some of them jumps and count the ticks.</p>
        <div className={styles.controls}>
          <button aria-pressed={overlapped} onClick={() => setOverlapped(!overlapped)}>
            Overlap them
          </button>
          {jumps.map((jump, i) => (
            <button key={i} aria-pressed={jump} onClick={() => setJumps(jumps.with(i, !jump))}>
              #{i + 1} jumps
            </button>
          ))}
        </div>
        <PipelineTable jumps={jumps} overlapped={overlapped} />
        <p>Real processors guess which way a jump will go and keep working, then throw the work away when the guess is wrong.</p>
      </section>
      <section>
        <h2>Cache</h2>
        <p>Here the cache has four lines of four boxes each. A miss brings in the whole line. Predict the hits before you choose.</p>
        <label>
          Order in which the program reads
          <select value={pattern} onChange={(e) => setPattern(e.target.value as Pattern)}>
            {Object.keys(patterns).map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <CacheRow addresses={patterns[pattern]} />
        <p>The tick counts are round numbers for scale: 1 for a hit, 100 for a trip to memory.</p>
      </section>
      <section>
        <h2>Cores</h2>
        <label>
          Part of the job that must run in order: {inOrder}%
          <input type="range" min={0} max={100} step={5} value={inOrder} onChange={(e) => setInOrder(+e.target.value)} />
        </label>
        <CoreBars inOrder={inOrder / 100} />
        <p>This ignores the time cores spend waiting on each other, so real gains are usually smaller.</p>
      </section>
    </div>
  );
}
