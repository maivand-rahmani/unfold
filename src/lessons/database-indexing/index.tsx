"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { buildIndex, lookupIndex, records, scanTable } from "./model";
import styles from "./lesson.module.css";
import { IndexDiagram } from "./index-diagram";

const chapters = [
  [
    "The table",
    "Our query asks for record 08. In this unsorted table, the scan reads one page after another.",
  ],
  [
    "The root",
    "A separator marks the first key in the branch to its right. Follow the branch whose range contains 08.",
  ],
  [
    "The leaf",
    "The leaf stores the sorted keys. If 08 is present, its entry identifies the table record.",
  ],
  [
    "The cost",
    "The two paths inspect the same data. The index adds storage and maintenance, but can skip most table pages.",
  ],
];

export default function DatabaseIndexing() {
  const [mode, setMode] = useState("Watch");
  const [chapter, setChapter] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [size, setSize] = useState(32);
  const [key, setKey] = useState(8);
  const [insert, setInsert] = useState(false);
  const keys = records(mode === "Watch" ? 32 : size);
  const added = mode === "Explore" && insert;
  if (added) keys.push(7);
  const query = mode === "Watch" ? 8 : key;
  const levels = buildIndex(keys);
  const index = lookupIndex(levels[0][0], query);
  const scan = scanTable(keys, query);
  const revealed = mode === "Explore" ? index.visited.length : chapter;
  const tableRead =
    mode === "Explore" || chapter === 0 || chapter === 3 ? scan.reads : 0;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      if (chapter === chapters.length - 1) setPlaying(false);
      else setChapter(chapter + 1);
    }, 4200);
    return () => clearTimeout(timer);
  }, [chapter, playing]);

  return (
    <main className={styles.lesson}>
      <header className={styles.header}>
        <Link href="/library">← Unfold Library</Link>
        <span>Databases / Database Indexing</span>
      </header>
      <div className={styles.content}>
        <p className={styles.label}>Storage &amp; retrieval</p>
        <h1>Database Indexing</h1>
        <p className={styles.subtitle}>
          How does a database find one record without looking at every page?
        </p>
        <div className={styles.modes} aria-label="Learning modes">
          {["Watch", "Explore", "Understand"].map((value) => (
            <button
              key={value}
              aria-pressed={mode === value}
              onClick={() => {
                setMode(value);
                setPlaying(false);
              }}
            >
              {value}
            </button>
          ))}
        </div>
        {mode === "Understand" ? (
          <article className={styles.article}>
            <h2>One more structure, fewer pages</h2>
            <p>
              A table stores records in pages. With no suitable index, the
              engine can read table pages and test their rows against the query.
              A B+ tree creates a separate, sorted route from a root page to
              leaf entries. Separators partition the key space, and the leaves
              carry keys with references to rows in this model.
            </p>
            <pre>
              <code>{`CREATE INDEX records_key_idx ON records (record_key);
SELECT payload FROM records WHERE record_key = 8;`}</code>
            </pre>
            <h2>Equality, ranges, and writes</h2>
            <p>
              For equality, one root-to-leaf descent narrows the search. For a
              range, an ordered index can continue through nearby leaves.
              Insertions and updates must maintain the index, and a full page
              may split. A planner may prefer a scan when a large fraction of
              rows qualify.
            </p>
            <h2>How to read this experiment</h2>
            <p>
              Each model page holds four entries or up to four child pointers.
              Keys are unique, and the scan stops at the first match. Index
              reads count the root-to-leaf path, with a separate table read for
              a matching payload. Insertion rebuilds the packed model to reveal
              changes in page count. Real engines maintain their trees
              incrementally, cache pages, and can sometimes answer a query
              directly from the index.
            </p>
            <p>
              <Link href="/search?q=B%2B+trees">
                Find B+ trees in the collection
              </Link>
            </p>
            <p>
              Further reading{" "}
              <a href="https://www.postgresql.org/docs/current/indexes.html">
                PostgreSQL index documentation ↗
              </a>
            </p>
          </article>
        ) : (
          <>
            {mode === "Explore" && (
              <div className={styles.parameters}>
                <label>
                  Rows{" "}
                  <select
                    value={size}
                    onChange={(event) => setSize(Number(event.target.value))}
                  >
                    <option>16</option>
                    <option>32</option>
                    <option>64</option>
                  </select>
                </label>
                <label>
                  Query key{" "}
                  <input
                    type="number"
                    value={key}
                    min={0}
                    max={999}
                    onChange={(event) =>
                      setKey(event.currentTarget.valueAsNumber || 0)
                    }
                  />
                </label>
                <button
                  aria-pressed={insert}
                  onClick={() => setInsert(!insert)}
                >
                  {insert ? "Remove key 7" : "Insert key 7"}
                </button>
              </div>
            )}
            {mode === "Watch" && (
              <div className={styles.chapter}>
                <strong>{chapters[chapter][0]}</strong>
                <p>{chapters[chapter][1]}</p>
              </div>
            )}
            <div className={styles.scene}>
              <IndexDiagram
                levels={levels}
                path={index.visited.slice(0, revealed)}
                query={query}
              />
              <section className={styles.table} aria-label="Table pages">
                <p className={styles.label}>Table pages</p>
                <div className={styles.tablePages}>
                  {scan.pages.map((page, n) => (
                    <div
                      key={n}
                      style={{ "--read-order": n } as React.CSSProperties}
                      className={
                        n < tableRead
                          ? `${styles.visited} ${mode === "Watch" && chapter === 0 ? styles.scanVisit : ""}`
                          : styles.page
                      }
                    >
                      <span>P{n + 1}</span>
                      <b>
                        {page.map((value) => (
                          <span
                            className={
                              n < tableRead && value === query
                                ? styles.match
                                : ""
                            }
                            key={value}
                          >
                            {value}{" "}
                          </span>
                        ))}
                      </b>
                    </div>
                  ))}
                </div>
              </section>
            </div>
            {mode === "Explore" || chapter === 3 ? (
              <div className={styles.metrics} role="status">
                <span>
                  <b>{scan.reads}</b> scan pages
                </span>
                <span>
                  <b>{index.visited.length}</b> index pages +{" "}
                  {Number(index.found)} table
                </span>
                <span>
                  <b>{levels.flat().length}</b> index pages stored
                </span>
                <span>{index.found ? "Match found" : "Key absent"}</span>
              </div>
            ) : null}
            {mode === "Watch" && (
              <div className={styles.player}>
                <button
                  onClick={() => {
                    if (!playing && chapter === chapters.length - 1)
                      setChapter(0);
                    setPlaying(!playing);
                  }}
                >
                  {playing
                    ? "Pause"
                    : chapter === chapters.length - 1
                      ? "Replay"
                      : "Play"}
                </button>
                <label>
                  Chapter{" "}
                  <input
                    type="range"
                    min={0}
                    max={3}
                    value={chapter}
                    onChange={(event) => setChapter(Number(event.target.value))}
                  />
                </label>
                <div className={styles.chapterButtons}>
                  {chapters.map(([name], n) => (
                    <button
                      key={name}
                      aria-pressed={n === chapter}
                      onClick={() => setChapter(n)}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
