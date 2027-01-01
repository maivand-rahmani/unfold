"use client";
import { useState } from "react";
import { ClockTrace } from "../insets";
import type { Start } from "../script";
import { alu, binary, settle, type AluOp } from "../sim/logic";
import { boot, programs } from "../sim/machine";
import { Stage } from "../stage";
import styles from "../lesson.module.css";

const state = boot(programs["5 + 3"]);
const byte = (text: string) => Math.max(0, Math.min(255, Math.floor(Number(text)) || 0));

export function AdderLab({ start }: { start: Start }) {
  const [a, setA] = useState(start.a ?? 5);
  const [b, setB] = useState(start.b ?? 3);
  const [op, setOp] = useState<AluOp>("ADD");
  const [column, setColumn] = useState(start.column ?? 0);
  const [open, setOpen] = useState(start.column !== undefined);
  const [wait, setWait] = useState<number>();
  const result = alu(op, a, b);
  const timing = settle(a, b);
  const adding = op === "ADD";
  const time = wait === undefined || !adding ? undefined : Math.min(wait, timing.history.length - 1);
  const read = time === undefined ? undefined : timing.history[time];
  const wrong = read !== undefined && read !== result.value;
  const slice = result.columns[column];

  return (
    <div className={styles.lab}>
      <div className={styles.frame}>
        <Stage
          view={{
            level: open ? "adder" : "alu",
            state,
            column,
            add: { columns: result.columns, done: 8, read: open ? undefined : wrong ? read : undefined },
          }}
        />
      </div>
      <div className={styles.panel}>
        <h2>Feed the ALU</h2>
        <div className={styles.row}>
          <label>
            First number
            <input type="number" min={0} max={255} value={a} onChange={(e) => setA(byte(e.target.value))} />
          </label>
          <label>
            Operation
            <select value={op} onChange={(e) => setOp(e.target.value as AluOp)}>
              <option value="ADD">add</option>
              <option value="SUB">subtract</option>
              <option value="AND">AND</option>
              <option value="OR">OR</option>
            </select>
          </label>
          <label>
            Second number
            <input type="number" min={0} max={255} value={b} onChange={(e) => setB(byte(e.target.value))} />
          </label>
        </div>
        <pre className={styles.bits}>
          {`${binary(a)}  ${a}\n${binary(b)}  ${b}\n--------\n${binary(result.value)}  ${result.value}`}
        </pre>
        <p aria-live="polite">
          {op === "ADD" && result.carry ? `The true sum is ${a + b}, which needs a ninth bit. Eight columns keep ${result.value}.` : ""}
          {op === "SUB" ? "Subtracting flips every bit of the second number and adds it with a starting carry of 1. The same adder does both." : ""}
          {op === "SUB" && a < b ? ` ${a} − ${b} is below zero, and wraps round to ${result.value}.` : ""}
          {op === "AND" || op === "OR" ? "Each column works alone here: no carry passes between them." : ""}
        </p>

        <h3>Open one slice</h3>
        <div className={styles.row}>
          <label>
            Column, counted from the right
            <select value={column} onChange={(e) => setColumn(+e.target.value)}>
              {result.columns.map((_, i) => (
                <option key={i} value={i}>
                  {i + 1} (worth {1 << i})
                </option>
              ))}
            </select>
          </label>
          <button aria-pressed={open} onClick={() => setOpen(!open)} disabled={op === "AND" || op === "OR"}>
            {open ? "Close the slice" : "See its gates"}
          </button>
        </div>
        {open && (
          <p>
            In: {slice.a}, {slice.b} and carry {slice.c}. Out: sum {slice.sum}, carry {slice.carry}.
          </p>
        )}

        {adding && (
          <>
            <h3>Choose the clock tick</h3>
            <label>
              Read the answer after {time ?? timing.settledAt} gate delays
              <input type="range" min={0} max={18} value={wait ?? timing.settledAt} onChange={(e) => setWait(+e.target.value)} />
            </label>
            <p aria-live="polite">
              {wrong ? `Too early: the output reads ${read}, not ${result.value}.` : `Late enough: these inputs settle after ${timing.settledAt}.`} Find two numbers that need the longest wait.
            </p>
            <ClockTrace a={a} b={b} at={time} />
          </>
        )}
      </div>
    </div>
  );
}
