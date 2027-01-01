"use client";
import { useState } from "react";
import type { Start } from "../script";
import { alu, nandSwitches, type Bit } from "../sim/logic";
import { boot, programs } from "../sim/machine";
import { Stage } from "../stage";
import styles from "../lesson.module.css";

const state = boot(programs["5 + 3"]);
const add = { columns: alu("ADD", 5, 3).columns, done: 1 };
const gates = [
  { name: "NOT A", make: "one NAND with both inputs joined to A", want: [1, 1, 0, 0] },
  { name: "A AND B", make: "a NAND followed by a NOT", want: [0, 0, 0, 1] },
  { name: "A OR B", make: "a NOT on each input, then a NAND", want: [0, 1, 1, 1] },
];
const inputs: [Bit, Bit][] = [[0, 0], [0, 1], [1, 0], [1, 1]];

export function GatesLab({ start }: { start: Start }) {
  const [[a, b], setIn] = useState<[Bit, Bit]>(start.gates ?? [1, 1]);
  const [seen, setSeen] = useState<string[]>([`${a}${b}`]);
  const [build, setBuild] = useState(0);
  const circuit = nandSwitches(a, b);
  const set = (x: Bit, y: Bit) => {
    setIn([x, y]);
    setSeen((s) => [...new Set([...s, `${x}${y}`])]);
  };

  return (
    <div className={styles.lab}>
      <div className={styles.frame}>
        <Stage view={{ level: "transistor", state, add, column: 0, gates: { a, b } }} />
      </div>
      <div className={styles.panel}>
        <h2>Four switches</h2>
        <div className={styles.controls}>
          <button aria-pressed={a === 1} onClick={() => set(a ? 0 : 1, b)}>
            Input A is {a}
          </button>
          <button aria-pressed={b === 1} onClick={() => set(a, b ? 0 : 1)}>
            Input B is {b}
          </button>
        </div>
        <p aria-live="polite">
          {circuit.toGround
            ? "Both lower switches are closed in a line, so the output reaches ground: 0."
            : `${circuit.transistors.filter((t) => t.kind === "p" && t.on).length === 2 ? "Both upper switches are" : "One upper switch is"} closed, so the output reaches power: 1.`}
        </p>
        <table className={styles.truth}>
          <caption>Try every input to fill the table</caption>
          <thead>
            <tr>
              <th scope="col">A</th>
              <th scope="col">B</th>
              <th scope="col">Out</th>
            </tr>
          </thead>
          <tbody>
            {inputs.map(([x, y]) => (
              <tr key={`${x}${y}`} aria-current={x === a && y === b ? "true" : undefined}>
                <td>{x}</td>
                <td>{y}</td>
                <td>{seen.includes(`${x}${y}`) ? nandSwitches(x, y).out : "?"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h3>Everything else from NAND</h3>
        <label>
          Gate to build
          <select value={build} onChange={(e) => setBuild(+e.target.value)}>
            {gates.map((g, i) => (
              <option key={g.name} value={i}>
                {g.name}
              </option>
            ))}
          </select>
        </label>
        <p>
          How would you wire NAND gates to give {gates[build].name}, which reads {gates[build].want.join(", ")} for inputs 00, 01, 10, 11?
        </p>
        <details key={build}>
          <summary>Show how</summary>
          <p>Use {gates[build].make}.</p>
        </details>
      </div>
    </div>
  );
}
