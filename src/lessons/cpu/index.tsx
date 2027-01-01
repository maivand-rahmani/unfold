"use client";
import { useState } from "react";
import { ModeTabs, type Mode } from "../../shared/ui/mode-tabs";
import { ReturnLink } from "../../shared/ui/return-link";
import { Explore } from "./explore";
import { Opening } from "./opening";
import { Understand } from "./understand";
import { Watch } from "./watch";
import styles from "./lesson.module.css";

const views = { watch: Watch, explore: Explore, understand: Understand };

export default function InsideACpu() {
  // The opening is being rebuilt. The lesson it will replace stays reachable.
  const [earlier, setEarlier] = useState(false);
  const [mode, setMode] = useState<Mode>("watch");
  const View = views[mode];
  if (!earlier) return <Opening onEarlier={() => setEarlier(true)} />;
  return (
    <main className={styles.lesson}>
      <header className={styles.top}>
        <ReturnLink />
        <ModeTabs mode={mode} onChange={setMode} />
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
