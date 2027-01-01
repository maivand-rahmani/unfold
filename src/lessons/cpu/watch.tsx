"use client";
import { useEffect, useState } from "react";
import { Board, plans } from "./board";
import { boot, programs, run } from "./model";
import { useTravel } from "./use-travel";
import styles from "./lesson.module.css";

const memory = programs["Multiply 3 × 4"];
const steps = run(memory);
const total = steps.at(-1)!.after.count;

/** Slow enough to follow at first. Then the clock takes over. */
export const secondsFor = (instructionNumber: number) =>
  Math.max(0.16, 1.9 * 0.68 ** (instructionNumber - 1));

export function Watch() {
  // -1 is the machine before its first move.
  const [at, setAt] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const step = at < 0 ? null : steps[at];
  const machine = step ? step.after : boot(memory);
  const seconds = secondsFor(machine.count || 1);
  const running = playing && at < steps.length - 1;
  const progress = useTravel(at, seconds);
  const fast = running && seconds < 0.6;
  // A value has not arrived while it is still travelling.
  const shown =
    step && progress < 1 ? (at > 0 ? steps[at - 1].after : boot(memory)) : machine;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setAt(at + 1), at < 0 ? 0 : seconds * 1000);
    return () => clearTimeout(timer);
  }, [at, running, seconds]);

  const jumpTo = (next: number) => {
    setPlaying(false);
    setAt(next);
  };
  const nextInstruction = () => {
    const found = steps.findIndex((s) => s.after.count > machine.count);
    jumpTo(found < 0 ? steps.length - 1 : found);
  };

  return (
    <div>
      <div className={styles.headline}>
        <p className={styles.counter}>
          <b>{machine.count}</b> of {total} instructions
        </p>
        <ol className={styles.phases} aria-label="Phase">
          {["Fetch", "Decode", "Execute"].map((phase) => (
            <li key={phase} aria-current={step?.phase === phase || undefined}>
              {phase}
            </li>
          ))}
        </ol>
      </div>
      {(["wide", "tall"] as const).map((shape) => (
        <Board
          key={shape}
          className={styles[shape]}
          plan={plans[shape]}
          machine={shown}
          step={step}
          progress={progress}
        />
      ))}
      <p className={styles.caption} role="status" aria-live={fast ? "off" : "polite"}>
        {machine.halted && !running
          ? `Halted. Byte 14 holds ${machine.memory[14]}: 3 × 4, worked out by adding, subtracting and jumping back.`
          : fast
            ? "The same three moves, faster. Watch byte 14 climb and byte 13 count down."
            : (step?.text ??
              "Sixteen numbers in memory. Some are a program and some are its data, and they look alike. Press Play.")}
      </p>
      <div className={styles.controls}>
        <button
          onClick={() => {
            if (!running && at >= steps.length - 1) setAt(-1);
            setPlaying(!running);
          }}
        >
          {running ? "Pause" : at >= steps.length - 1 ? "Replay" : "Play"}
        </button>
        <button disabled={at < 0} onClick={() => jumpTo(at - 1)}>
          Back
        </button>
        <button disabled={at >= steps.length - 1} onClick={() => jumpTo(at + 1)}>
          One move
        </button>
        <button disabled={at >= steps.length - 1} onClick={nextInstruction}>
          Next instruction
        </button>
        <button disabled={at >= steps.length - 1} onClick={() => jumpTo(steps.length - 1)}>
          Skip to the end
        </button>
      </div>
    </div>
  );
}
