"use client";
import { useCallback, useState } from "react";
import { ModeTabs, type Mode } from "../../shared/ui/mode-tabs";
import { ReturnLink } from "../../shared/ui/return-link";
import { Explore } from "./explore";
import type { Start } from "./script";
import { Understand } from "./understand";
import { Watch } from "./watch";
import styles from "./lesson.module.css";

export default function InsideACpu() {
  const [mode, setMode] = useState<Mode>("watch");
  // Held here, so that leaving Watch and coming back keeps your place.
  const [index, setIndex] = useState(0);
  const [start, setStart] = useState<Start>({ lab: "machine" });
  const go = useCallback((n: number) => setIndex(n), []);

  return (
    <main className={styles.lesson}>
      <header className={styles.top}>
        <ReturnLink />
        <h1>Inside a CPU</h1>
        <ModeTabs className={styles.modes} mode={mode} onChange={setMode} />
      </header>
      {mode === "watch" && (
        <Watch
          index={index}
          setIndex={go}
          onExplore={(next) => {
            setStart(next);
            setMode("explore");
          }}
        />
      )}
      {mode === "explore" && <Explore start={start} />}
      {mode === "understand" && <Understand />}
    </main>
  );
}
