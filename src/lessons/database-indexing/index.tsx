"use client";
import Link from "next/link";
import { useState } from "react";
import { Explore } from "./explore";
import { Understand } from "./understand";
import { Watch } from "./watch";
import styles from "./lesson.module.css";

const modes = { Watch, Explore, Understand };

export default function DatabaseIndexing() {
  const [mode, setMode] = useState<keyof typeof modes>("Watch");
  const View = modes[mode];
  return (
    <main className={styles.lesson}>
      <header className={styles.header}>
        <Link href="/library">← Unfold Library</Link>
        <span>Databases / Database Indexing</span>
      </header>
      <div className={styles.content}>
        <h1>Database Indexing</h1>
        <p className={styles.subtitle}>
          How does a database find one row without looking at every page?
        </p>
        <div className={styles.modes} aria-label="Learning modes">
          {(Object.keys(modes) as (keyof typeof modes)[]).map((value) => (
            <button
              key={value}
              aria-pressed={mode === value}
              onClick={() => setMode(value)}
            >
              {value}
            </button>
          ))}
        </div>
        <View />
      </div>
    </main>
  );
}
