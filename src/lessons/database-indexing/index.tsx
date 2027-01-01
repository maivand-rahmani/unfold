"use client";
import { useState } from "react";
import { ModeTabs, type Mode } from "../../shared/ui/mode-tabs";
import { ReturnLink } from "../../shared/ui/return-link";
import { Explore } from "./explore";
import { Understand } from "./understand";
import { Watch } from "./watch";
import styles from "./lesson.module.css";

const views = { watch: Watch, explore: Explore, understand: Understand };

export default function DatabaseIndexing() {
  const [mode, setMode] = useState<Mode>("watch");
  const View = views[mode];
  return (
    <main className={styles.lesson}>
      <header className={styles.header}>
        <ReturnLink />
        <span>Databases / Database Indexing</span>
      </header>
      <div className={styles.content}>
        <h1>Database Indexing</h1>
        <p className={styles.subtitle}>
          How does a database find one row without looking at every page?
        </p>
        <ModeTabs mode={mode} onChange={setMode} className={styles.modes} />
        <View />
      </div>
    </main>
  );
}
