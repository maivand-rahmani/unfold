"use client";
import Link from "next/link";
import { useState } from "react";
import { createIndex, rangeCost, records } from "./model";
import styles from "./lesson.module.css";

const keys = records(64);
const index = createIndex(keys);

function WhenToScan() {
  const [matches, setMatches] = useState(2);
  const cost = rangeCost(index, keys, 2, matches * 2);
  const most = Math.max(cost.index, cost.scan);
  return (
    <figure className={styles.compare}>
      <label>
        Rows matching, out of {keys.length}
        <input
          type="range"
          min={1}
          max={keys.length}
          value={matches}
          onChange={(event) => setMatches(Number(event.target.value))}
        />
        <output>{cost.matches}</output>
      </label>
      {(["index", "scan"] as const).map((way) => (
        <p key={way}>
          <span>{way === "index" ? "Through the index" : "Scanning"}</span>
          <i style={{ width: `${(cost[way] / most) * 100}%` }} />
          <b>{cost[way]} reads</b>
        </p>
      ))}
      <figcaption>
        Modelled worst case: nothing cached, and each matching row costs its own
        table page visit.
      </figcaption>
    </figure>
  );
}

export function Understand() {
  return (
    <article className={styles.article}>
      <h2>One more structure, fewer pages</h2>
      <p>
        A database reads and writes in pages. With no suitable index, it reads
        every table page and tests each row. An index is a second, sorted
        structure. In a B+ tree, branch pages hold separators that say which
        child covers which keys, and leaf pages hold the keys with a reference
        to each row. All leaves sit at the same depth, so every lookup costs
        about the same.
      </p>
      <pre>
        <code>{`CREATE UNIQUE INDEX records_key_idx ON records (record_key);

SELECT payload FROM records WHERE record_key = 38;
SELECT payload FROM records WHERE record_key BETWEEN 20 AND 30;`}</code>
      </pre>
      <p>
        To see what a real database chose, put <code>EXPLAIN</code> in front of
        a query.
      </p>
      <h2>When scanning wins</h2>
      <p>
        An index helps when it narrows the work. If a query wants much of the
        table, following one reference per row costs more than reading each page
        once. Planners estimate this and often choose a sequential scan.
      </p>
      <WhenToScan />
      <h2>What it costs</h2>
      <p>
        The index takes its own pages, and every insert, delete or change of an
        indexed key has to keep it up to date. When a page is full it splits,
        which writes more than one page. An index that no query uses is cost
        without benefit.
      </p>
      <h2>What this model leaves out</h2>
      <p>
        Here a table page holds two rows and an index page four keys, so the
        shapes fit on screen. Real pages hold far more, which makes real trees
        very wide and shallow. Real engines also cache pages, link neighbouring
        leaves for range scans, sometimes answer from the index alone, and
        handle many writers at once. The numbers here count modelled page reads.
        They are not measured query times.
      </p>
      <p>
        <Link href="/search?q=B%2B+trees">Find B+ trees in the collection</Link>
      </p>
      <h2>Sources</h2>
      <ul>
        {[
          ["PostgreSQL: introduction to indexes", "https://www.postgresql.org/docs/current/indexes-intro.html"],
          ["PostgreSQL: using EXPLAIN", "https://www.postgresql.org/docs/current/using-explain.html"],
          ["SQLite: query planning", "https://www.sqlite.org/queryplanner.html"],
        ].map(([name, href]) => (
          <li key={href}>
            <a href={href}>{name} ↗</a>
          </li>
        ))}
      </ul>
    </article>
  );
}
