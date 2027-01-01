"use client";
import Link from "next/link";
import { useState } from "react";
import { Explore } from "./explore";
import { Understand } from "./understand";
import { Watch } from "./watch";
import styles from "./lesson.module.css";

const modes = { Watch, Explore, Understand };

export default function InsideACpu() {
  const [mode, setMode] = useState<keyof typeof modes>("Watch");
  const View = modes[mode];
  return (
    <main className={styles.lesson}>
      <header className={styles.top}>
        <Link href="/library">← Unfold Library</Link>
        <div aria-label="Learning modes">
          {(Object.keys(modes) as (keyof typeof modes)[]).map((value) => (
            <button key={value} aria-pressed={mode === value} onClick={() => setMode(value)}>
              {value}
            </button>
          ))}
        </div>
      </header>
      <div className={styles.content}>
        <h1>Inside a CPU</h1>
        <p className={styles.subtitle}>
          Three moves, repeated without end: fetch, decode, execute.
        </p>
        <View />
      </div>
    </main>
  );
}
