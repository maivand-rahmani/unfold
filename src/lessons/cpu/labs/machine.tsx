"use client";
import { useState } from "react";
import { binary } from "../sim/logic";
import { challenges, judge } from "../sim/challenges";
import { assembly, boot, compile, encode, decode, instruction, OPS, programs, run, type Micro, type Op, type ProgramName, type State } from "../sim/machine";
import { Stage } from "../stage";
import styles from "../lesson.module.css";

const needsAddress: Op[] = ["LOADA", "LOADB", "STORE", "JUMP", "JZERO"];
const opName = (op: Op) => ({ LOADA: "LOAD A", LOADB: "LOAD B", STORE: "STORE A" })[op as "STORE"] ?? op;
const byte = (text: string) => Math.max(0, Math.min(255, Math.floor(Number(text)) || 0));

export function MachineLab({ step }: { step?: number }) {
  const [source, setSource] = useState<number[]>(programs["5 + 3"]);
  // Coming from Watch, the machine is exactly where the story left it.
  const [history, setHistory] = useState<Micro[]>(() => (step === undefined ? [] : run(boot(programs["5 + 3"])).slice(0, step + 1)));
  const [queue, setQueue] = useState<Micro[]>(() => (step === undefined ? [] : run(boot(programs["5 + 3"])).slice(step + 1).filter(sameInstruction(step))));
  const [state, setState] = useState<State>(() => history.at(-1)?.after ?? boot(source));
  const [sum, setSum] = useState("5 + 3");
  const [selected, setSelected] = useState(14);
  const [guess, setGuess] = useState("");
  const [said, setSaid] = useState("");
  const [task, setTask] = useState(0);
  const [verdict, setVerdict] = useState<ReturnType<typeof judge>>();

  const shown = history.at(-1) ?? null;

  function load(memory: number[]) {
    setSource(memory);
    setState(boot(memory));
    setHistory([]);
    setQueue([]);
    setSaid("");
    setVerdict(undefined);
  }

  /** The next micro-step, starting a new instruction when the last one is done. */
  function micro() {
    const [next, ...rest] = queue.length ? queue : instruction(state);
    setHistory((h) => [...h, next]);
    setQueue(rest);
    setState(next.after);
  }

  function whole() {
    const rest = queue.length ? queue : instruction(state);
    const after = rest.at(-1)!.after;
    if (guess !== "") setSaid(Number(guess) === after.a ? `Right: A is ${after.a}.` : `A is ${after.a}, not ${guess}. Step through it to see why.`);
    setGuess("");
    setHistory((h) => [...h, ...rest]);
    setQueue([]);
    setState(after);
  }

  function toEnd() {
    const rest = [...queue];
    const from = rest.at(-1)?.after ?? state;
    const all = [...rest, ...run(from)];
    if (!all.length) return;
    setHistory((h) => [...h, ...all]);
    setQueue([]);
    setState(all.at(-1)!.after);
  }

  /** Changes a value where the machine is now, without starting over. */
  function poke(change: Partial<State>) {
    setState((s) => ({ ...s, ...change }));
    setHistory([]);
    setQueue([]);
  }

  function write(address: number, value: number) {
    poke({ memory: state.memory.with(address, value) });
    setSource((m) => m.with(address, value));
    setVerdict(undefined);
  }

  const value = state.memory[selected];
  const { op, address } = decode(value);
  const next = state.memory[state.pc];
  const challenge = challenges[task];

  return (
    <div className={styles.lab}>
      <div className={styles.frame}>
        <Stage view={{ level: "core", state, micro: shown, progress: 1 }} onSelectByte={setSelected} />
      </div>
      <div className={styles.panel}>
        <h2>Run the machine</h2>
        <p aria-live="polite" className={styles.now}>
          {state.halted ? "Halted. " : ""}
          {shown ? (
            <>
              <strong>{shown.phase}.</strong> {shown.text}
            </>
          ) : (
            `Ready. The program counter is ${state.pc}, and box ${state.pc} reads ${assembly(next)}.`
          )}
        </p>
        <div className={styles.controls}>
          <button className={styles.primary} onClick={micro} disabled={state.halted && !queue.length}>
            Next switch
          </button>
          <button onClick={whole} disabled={state.halted && !queue.length}>
            Whole instruction
          </button>
          <button onClick={toEnd} disabled={state.halted && !queue.length}>
            Run to the end
          </button>
          <button onClick={() => load(source)}>Start over</button>
        </div>
        <label>
          Program
          <select
            value=""
            onChange={(e) => {
              if (e.target.value === "empty") load(Array(16).fill(0));
              else if (e.target.value) load(programs[e.target.value as ProgramName]);
            }}
          >
            <option value="">Load a program…</option>
            {Object.keys(programs).map((name) => (
              <option key={name}>{name}</option>
            ))}
            <option value="empty">Empty memory</option>
          </select>
        </label>
        <form
          className={styles.row}
          onSubmit={(e) => {
            e.preventDefault();
            const memory = compile(sum);
            if (memory) load(memory);
            else setSaid("This tiny translator only knows one + or −, with numbers up to 255.");
          }}
        >
          <label>
            Or write a sum
            <input value={sum} onChange={(e) => setSum(e.target.value)} />
          </label>
          <button>Translate</button>
        </form>
        <label>
          Predict: what will A hold after this instruction?
          <input inputMode="numeric" value={guess} onChange={(e) => setGuess(e.target.value.replace(/\D/g, ""))} placeholder="then press Whole instruction" />
        </label>
        <p aria-live="polite">{said}</p>

        <h3>Change the machine</h3>
        <div className={styles.row}>
          <label>
            Register A
            <input type="number" min={0} max={255} value={state.a} onChange={(e) => poke({ a: byte(e.target.value) })} />
          </label>
          <label>
            Register B
            <input type="number" min={0} max={255} value={state.b} onChange={(e) => poke({ b: byte(e.target.value) })} />
          </label>
        </div>
        <label>
          Box (or tap one in the picture)
          <select value={selected} onChange={(e) => setSelected(+e.target.value)}>
            {state.memory.map((v, i) => (
              <option key={i} value={i}>
                {i}: {binary(v)} = {v}
                {v >= 16 ? `, or ${assembly(v)}` : ""}
              </option>
            ))}
          </select>
        </label>
        <label>
          Holds the number
          <input type="number" min={0} max={255} value={value} onChange={(e) => write(selected, byte(e.target.value))} />
        </label>
        <div className={styles.row}>
          <label>
            Or the instruction
            <select value={op ?? ""} onChange={(e) => write(selected, encode(e.target.value as Op, needsAddress.includes(e.target.value as Op) ? address : 0))}>
              {!op && <option value="">none</option>}
              {OPS.map((name) => (
                <option key={name} value={name}>
                  {opName(name)}
                </option>
              ))}
            </select>
          </label>
          {op && needsAddress.includes(op) && (
            <label>
              with box
              <select value={address} onChange={(e) => write(selected, encode(op, +e.target.value))}>
                {state.memory.map((_, i) => (
                  <option key={i} value={i}>
                    {i}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>

        <h3>Solve it yourself</h3>
        <label>
          Problem
          <select
            value={task}
            onChange={(e) => {
              setTask(+e.target.value);
              setVerdict(undefined);
            }}
          >
            {challenges.map((c, i) => (
              <option key={c.name} value={i}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <p>{challenge.task} Write your program from box 0 and end it with HALT.</p>
        <details>
          <summary>A hint</summary>
          <p>{challenge.hint}</p>
        </details>
        <div className={styles.controls}>
          <button onClick={() => load(Array(16).fill(0))}>Empty the memory</button>
          <button className={styles.primary} onClick={() => setVerdict(judge(challenge, source))}>
            Check my program
          </button>
        </div>
        <div aria-live="polite">
          {verdict && (
            <>
              <p>{verdict.every((r) => r.ok) ? "Solved, on numbers you did not choose." : "Not yet."}</p>
              <ul className={styles.cases}>
                {verdict.map((r, i) => (
                  <li key={i}>
                    {Object.entries(r.input).map(([box, v]) => `box ${box} = ${v}`).join(", ")}: wanted {r.want}, got {r.got}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/** Keeps the rest of the instruction that the story stopped inside. */
function sameInstruction(step: number) {
  const all = run(boot(programs["5 + 3"]));
  const end = all.findIndex((s, i) => i >= step && s.phase === "Execute" && all[i + 1]?.phase !== "Execute");
  return (_: Micro, i: number) => i < end - step;
}
