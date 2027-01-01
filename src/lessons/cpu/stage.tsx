"use client";
import { recall, remember } from "../../shared/lib/visit";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { Board, plans } from "./board";
import type { Machine, Step } from "./model";
import styles from "./lesson.module.css";

const Scene = dynamic(() => import("./scene"), {
  ssr: false,
  loading: () => <div className={styles.scene} aria-busy="true" />,
});

const KEY = "cpu-view";

/** The machine in 3D, or as a flat diagram where asked for or where 3D can't run. */
export function Stage(props: {
  machine: Machine;
  step: Step | null;
  progress: number;
  selected?: number;
  onSelect?: (address: number) => void;
}) {
  // Unknown until mounted: only the browser can say whether it draws 3D.
  const [view, setView] = useState<"3D" | "Flat" | null>(null);
  const [capable, setCapable] = useState(false);

  useEffect(() => {
    const able = Boolean(document.createElement("canvas").getContext("webgl2"));
    setCapable(able);
    setView(able && recall(KEY) !== "Flat" ? "3D" : "Flat");
  }, []);

  return (
    <div>
      {capable && (
        <div className={styles.views} aria-label="View">
          {(["3D", "Flat"] as const).map((name) => (
            <button
              key={name}
              aria-pressed={view === name}
              onClick={() => {
                setView(name);
                remember(KEY, name);
              }}
            >
              {name}
            </button>
          ))}
        </div>
      )}
      {view === "3D" && <Scene {...props} />}
      {view === "Flat" &&
        (["wide", "tall"] as const).map((shape) => (
          <Board key={shape} className={styles[shape]} plan={plans[shape]} {...props} />
        ))}
    </div>
  );
}
