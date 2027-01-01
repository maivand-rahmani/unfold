/** The things that read better flat: bit patterns and small tables. */
import { binary, settle } from "./sim/logic";
import { cache, pipeline, speedup, STAGES } from "./sim/speed";
import { chapters } from "./script";
import styles from "./lesson.module.css";

export function ByteCode({ byte }: { byte: number }) {
  const bits = binary(byte);
  return (
    <figure className={styles.byte}>
      <span data-tone="instruction">
        <b>{bits.slice(0, 4)}</b>what: LOAD A
      </span>
      <span data-tone="data">
        <b>{bits.slice(4)}</b>where: box {byte & 15}
      </span>
    </figure>
  );
}

export function PipelineTable({ jumps, overlapped }: { jumps: boolean[]; overlapped: boolean }) {
  const { rows, cycles } = pipeline(jumps, overlapped);
  return (
    <div className={styles.scroll}>
      <table className={styles.timing}>
        <caption>
          {overlapped ? "Overlapped" : "One at a time"}: {cycles} ticks for {jumps.length} instructions
        </caption>
        <tbody>
          {rows.map((start, i) => (
            <tr key={i}>
              <th scope="row">{jumps[i] ? "jump" : `#${i + 1}`}</th>
              {Array.from({ length: cycles }, (_, t) => (
                <td key={t} data-stage={STAGES[t - start]}>
                  {STAGES[t - start]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function CacheRow({ addresses }: { addresses: number[] }) {
  const result = cache(addresses);
  return (
    <figure className={styles.cacheRow}>
      <ol>
        {result.trace.map((t, i) => (
          <li key={i} data-hit={t.hit}>
            <b>{t.address}</b>
            {t.hit ? "hit" : "miss"}
          </li>
        ))}
      </ol>
      <figcaption>
        {result.hits} of {addresses.length} found in the cache. Cost about {result.cost} ticks.
      </figcaption>
    </figure>
  );
}

export function CoreBars({ inOrder }: { inOrder: number }) {
  return (
    <ul className={styles.bars}>
      {[1, 2, 4, 8, 64].map((n) => (
        <li key={n}>
          <span>
            {n} {n === 1 ? "core" : "cores"}
          </span>
          <i style={{ inlineSize: `${(speedup(inOrder, n) / 5) * 60}%` }} />
          <b>{speedup(inOrder, n).toFixed(1)}×</b>
        </li>
      ))}
    </ul>
  );
}

export function ClockTrace({ a, b, at }: { a: number; b: number; at?: number }) {
  const { history, settledAt } = settle(a, b);
  return (
    <figure className={styles.trace}>
      <ol>
        {history.slice(0, settledAt + 1).map((value, t) => (
          <li key={t} data-right={value === ((a + b) & 255) && t >= settledAt} data-now={t === at}>
            <small>{t}</small>
            <b>{value}</b>
          </li>
        ))}
      </ol>
      <figcaption>
        What the output reads after each gate delay. It holds still after {settledAt}.
      </figcaption>
    </figure>
  );
}

export function Chain() {
  const links = ["A wish: 5 + 3", "A program: total = 5 + 3", "Instructions in memory", "Fetch and decode", "Registers and ALU", "Gates", "Transistors", "8, written to memory"];
  return (
    <ol className={styles.chain} aria-label={chapters[8].name}>
      {links.map((link) => (
        <li key={link}>{link}</li>
      ))}
    </ol>
  );
}
