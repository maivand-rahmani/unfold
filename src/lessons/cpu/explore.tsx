"use client";
import { useEffect, useMemo, useState } from "react";
import { Board, plans } from "./board";
import {
  bits,
  boot,
  describe,
  moves,
  programs,
  run,
  type Step,
} from "./model";
import { useTravel } from "./use-travel";
import styles from "./lesson.module.css";

type Name = keyof typeof programs;
const LIMIT = 200;

/** The right move and two others, in an order that doesn't give it away. */
function choices(step: Step, at: number) {
  const others = Object.values(moves).filter((move) => move !== step.move);
  const options = [others[(at * 3) % others.length], others[(at * 7 + 4) % others.length]];
  if (options[0] === options[1]) options[1] = others[(at * 7 + 5) % others.length];
  options.splice(at % 3, 0, step.move);
  return options;
}

export function Explore() {
  const [name, setName] = useState<Name>("Multiply 3 × 4");
  const [memory, setMemory] = useState(programs["Multiply 3 × 4"]);
  const [at, setAt] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [driving, setDriving] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [selected, setSelected] = useState(12);
  const [draft, setDraft] = useState(String(programs["Multiply 3 × 4"][12]));
  const [won, setWon] = useState({ thirty: false, forever: false });

  const steps = useMemo(() => run(memory, LIMIT), [memory]);
  const end = steps.length - 1;
  const step = at < 0 ? null : steps[at];
  const machine = step ? step.after : boot(memory);
  const running = playing && at < end;
  const progress = useTravel(at, running ? 0.3 : 0.9);
  const before = at > 0 ? steps[at - 1].after : boot(memory);
  const endless = at === end && !machine.halted;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setAt(at + 1), 260);
    return () => clearTimeout(timer);
  }, [at, running]);

  useEffect(() => {
    if (at !== end) return;
    if (!machine.halted) setWon((w) => ({ ...w, forever: true }));
    else if (machine.memory[14] === 30 && name === "Multiply 3 × 4")
      setWon((w) => ({ ...w, thirty: true }));
  }, [at, end, machine, name]);

  const load = (next: number[]) => {
    setMemory(next);
    setAt(-1);
    setPlaying(false);
    setFeedback("");
  };
  const select = (address: number) => {
    setSelected(address);
    setDraft(String(memory[address]));
  };
  const value = Number(draft);
  const valid = draft !== "" && Number.isInteger(value) && value >= 0 && value <= 255;
  const next = steps[at + 1];

  return (
    <div>
      <div className={styles.controls}>
        <label>
          Program
          <select
            value={name}
            onChange={(event) => {
              const chosen = event.target.value as Name;
              setName(chosen);
              load(programs[chosen]);
              setDraft(String(programs[chosen][selected]));
            }}
          >
            {Object.keys(programs).map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <button aria-pressed={driving} onClick={() => {
          setDriving(!driving);
          setPlaying(false);
          setFeedback("");
        }}>
          Be the control unit
        </button>
      </div>
      {(["wide", "tall"] as const).map((shape) => (
        <Board
          key={shape}
          className={styles[shape]}
          plan={plans[shape]}
          machine={step && progress < 1 ? before : machine}
          step={step}
          progress={progress}
          selected={selected}
          onSelect={select}
        />
      ))}
      <p className={styles.caption} role="status">
        {feedback ||
          (endless
            ? `Still running after ${LIMIT} instructions. This program does not stop.`
            : (step?.text ??
              (driving
                ? "You decide each move. Choose what happens first."
                : "Press Step, or pick a byte in memory and change it.")))}
      </p>
      {driving && next ? (
        <div className={styles.choices}>
          <p>What does the machine do next?</p>
          {choices(next, at + 1).map((move) => (
            <button
              key={move}
              onClick={() => {
                if (move !== next.move) {
                  setFeedback(
                    `Not yet. Think about what ${next.phase.toLowerCase()} needs at this point.`,
                  );
                  return;
                }
                setFeedback("");
                setAt(at + 1);
              }}
            >
              {move}
            </button>
          ))}
        </div>
      ) : null}
      <div className={styles.controls}>
        {!driving && (
          <>
            <button disabled={at >= end} onClick={() => { setPlaying(false); setAt(at + 1); }}>
              Step
            </button>
            <button disabled={at >= end} onClick={() => setPlaying(!running)}>
              {running ? "Pause" : "Run"}
            </button>
            <button disabled={at >= end} onClick={() => { setPlaying(false); setAt(end); }}>
              Run to the end
            </button>
          </>
        )}
        <button disabled={at < 0} onClick={() => load(memory)}>
          Restart
        </button>
      </div>
      <form
        className={styles.editor}
        onSubmit={(event) => {
          event.preventDefault();
          if (valid) load(memory.with(selected, value));
        }}
      >
        <span>
          <label htmlFor="cpu-byte">Byte</label>
          <select
            id="cpu-byte"
            value={selected}
            onChange={(event) => select(Number(event.target.value))}
          >
            {memory.map((_, n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </span>
        <label>
          New value
          <input
            type="number"
            min={0}
            max={255}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
        </label>
        <button type="submit" disabled={!valid}>
          Write
        </button>
        <p>
          {valid ? (
            <>
              {value} is <code>{bits(value)}</code>. As data it is the number {value}.
              As an instruction it is {describe(value)}.
            </>
          ) : (
            "A byte holds a whole number from 0 to 255."
          )}
        </p>
      </form>
      <ul className={styles.challenges} aria-label="Challenges">
        <li data-done={won.thirty}>
          In the multiply program, make byte 14 finish at 30.
          {won.thirty && " Done."}
        </li>
        <li data-done={won.forever}>
          Change one byte so that a program never stops.
          {won.forever && " Done."}
        </li>
      </ul>
    </div>
  );
}
