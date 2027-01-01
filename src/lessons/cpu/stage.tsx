"use client";
/** Holds the 3D scene. It is loaded only when needed, and has a text twin. */
import dynamic from "next/dynamic";
import { Component, useEffect, useState, type ReactNode } from "react";
import { assembly } from "./sim/machine";
import { binary } from "./sim/logic";
import type { View } from "./scene";
import styles from "./lesson.module.css";

const Scene = dynamic(() => import("./scene"), {
  ssr: false,
  loading: () => <p className={styles.loading}>Opening the machine…</p>,
});

/** The same state in words, for screen readers and for browsers without 3D. */
export function describe(view: View) {
  const { state } = view;
  if (view.level === "board") return "A processor package on a board, beside the memory.";
  if (view.level === "modern") return "Four cores, each with its own cache, a shared cache, and memory farther away.";
  if (view.level === "transistor" && view.gates) {
    const { a, b } = view.gates;
    return `A NAND gate made of four transistors. A is ${a}, B is ${b}, output is ${a && b ? 0 : 1}.`;
  }
  if (view.add) {
    const { columns, done, read } = view.add;
    const value = read ?? columns.reduce((v, w, n) => v | (w.sum << n), 0);
    const inputs = (key: "a" | "b") => columns.reduce((v, w, n) => v | (w[key] << n), 0);
    const column = view.level === "adder" ? columns[view.column ?? 0] : null;
    if (column)
      return `Adder slice ${view.column}: inputs ${column.a} and ${column.b}, carry in ${column.c}, sum ${column.sum}, carry out ${column.carry}.`;
    return `The ALU adds ${binary(inputs("a"))} and ${binary(inputs("b"))}. ${done >= 8 ? `It reads ${binary(value)}, which is ${value}.` : `${done} of 8 columns are finished.`}`;
  }
  const code = state.memory.slice(0, state.memory.indexOf(0) + 1);
  const data = state.memory.flatMap((v, i) => (i >= code.length && v ? [`box ${i} holds ${v}`] : []));
  return `Program counter ${state.pc}. Instruction register ${state.ir === null ? "empty" : assembly(state.ir)}. A is ${state.a}. B is ${state.b}. Program: ${code.map(assembly).join("; ")}. ${data.join(", ")}.`;
}

class Fallback extends Component<{ children: ReactNode; text: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.text : this.props.children;
  }
}

export function Stage({ view, onSelectByte }: { view: View; onSelectByte?: (address: number) => void }) {
  const [webgl, setWebgl] = useState(true);
  useEffect(() => {
    setWebgl(!!document.createElement("canvas").getContext("webgl2"));
  }, []);
  const words = describe(view);
  const text = <p className={styles.noScene}>{words}</p>;
  return (
    <div className={styles.stage} role="img" aria-label={words}>
      {webgl ? (
        <Fallback text={text}>
          <Scene view={view} onSelectByte={onSelectByte} />
        </Fallback>
      ) : (
        text
      )}
    </div>
  );
}
