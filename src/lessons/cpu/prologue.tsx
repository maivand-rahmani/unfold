"use client";
/** The lesson's first minute: the visitor does a processor's job by hand. */
import { useState } from "react";
import styles from "./lesson.module.css";

type Place = "13" | "14" | "15" | "left" | "right" | "add" | "stop";

const lines: { line: string; press: Place; hint: string }[] = [
  { line: "Copy box 14 into your left hand.", press: "14", hint: "Tap box 14." },
  { line: "Copy box 15 into your right hand.", press: "15", hint: "Tap box 15." },
  { line: "Add your hands. Keep the result in the left.", press: "add", hint: "Tap the adding machine." },
  { line: "Copy your left hand into box 13.", press: "13", hint: "Tap box 13." },
  { line: "Stop.", press: "stop", hint: "Tap Stop." },
];

export function Prologue({ onDone }: { onDone: () => void }) {
  const [at, setAt] = useState(0);
  const [wrong, setWrong] = useState(false);
  const left = at >= 3 ? "8" : at >= 1 ? "5" : "";
  const right = at >= 2 ? "3" : "";
  const over = at === lines.length;

  function press(place: Place) {
    if (over) return;
    if (place !== lines[at].press) return setWrong(true);
    setWrong(false);
    setAt(at + 1);
    if (at + 1 === lines.length) onDone();
  }

  const box = (address: "13" | "14" | "15", value: string) => (
    <button key={address} onClick={() => press(address)}>
      <small>box {address}</small>
      <b>{value || "empty"}</b>
    </button>
  );

  return (
    <div className={styles.prologue}>
      <ol className={styles.list}>
        {lines.map((l, i) => (
          <li key={l.line} aria-current={i === at ? "step" : undefined} data-done={i < at}>
            {l.line}
          </li>
        ))}
      </ol>
      <div className={styles.boxes}>{[box("13", at >= 4 ? "8" : ""), box("14", "5"), box("15", "3")]}</div>
      <div className={styles.hands}>
        <p>
          <small>left hand</small>
          <b>{left || "—"}</b>
        </p>
        <button onClick={() => press("add")}>
          <small>adding machine</small>
          <b>+</b>
        </button>
        <p>
          <small>right hand</small>
          <b>{right || "—"}</b>
        </p>
      </div>
      <button className={styles.stop} onClick={() => press("stop")}>
        Stop
      </button>
      <p className={styles.hint} aria-live="polite">
        {over
          ? "Done. Box 13 holds 8."
          : wrong
            ? `Not that one. Do only what line ${at + 1} says. ${lines[at].hint}`
            : `Line ${at + 1}: ${lines[at].hint}`}
      </p>
    </div>
  );
}
