"use client";
import { useState } from "react";
import { AdderLab } from "./labs/adder";
import { GatesLab } from "./labs/gates";
import { MachineLab } from "./labs/machine";
import { SpeedLab } from "./labs/speed";
import type { Lab, Start } from "./script";
import styles from "./lesson.module.css";

const labs: Record<Lab, string> = { machine: "The machine", adder: "The adder", gates: "Switches", speed: "Speed" };

export function Explore({ start }: { start: Start }) {
  const [lab, setLab] = useState(start.lab);
  return (
    <section aria-label="Explore">
      <div className={styles.labs} role="group" aria-label="Laboratory">
        {(Object.keys(labs) as Lab[]).map((id) => (
          <button key={id} aria-pressed={lab === id} onClick={() => setLab(id)}>
            {labs[id]}
          </button>
        ))}
      </div>
      {lab === "machine" && <MachineLab step={start.step} />}
      {lab === "adder" && <AdderLab start={start} />}
      {lab === "gates" && <GatesLab start={start} />}
      {lab === "speed" && <SpeedLab />}
    </section>
  );
}
