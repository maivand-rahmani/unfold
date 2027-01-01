"use client";
import { useEffect, useRef, useState } from "react";
import { ReturnLink } from "../../shared/ui/return-link";
import styles from "./opening.module.css";

/* The opening: the visitor does the processor's job by hand before hearing any
   of its names. A list, three boxes and one hand. */

const LINES = [
  "Pick up the number in Bread.",
  "Add the number in Milk to it.",
  "Put what you hold into Total.",
  "Stop.",
];
type Target = "Bread" | "Milk" | "Total" | "Stop";
const WANTED: Target[] = ["Bread", "Milk", "Total", "Stop"];

const NAMES = [
  { part: "you", plain: "The one following the list", name: "CPU", more: "The processor. It does one small thing, then the next." },
  { part: "list", plain: "The list", name: "program", more: "Each line is an instruction." },
  { part: "boxes", plain: "The boxes", name: "memory", more: "Where numbers wait until a line asks for them." },
  { part: "hand", plain: "Your hand", name: "register", more: "The CPU works on numbers it is holding." },
  { part: "mark", plain: "Your finger on the line", name: "program counter", more: "How the CPU knows what comes next." },
] as const;

type Part = (typeof NAMES)[number]["part"];
type Stage = "ask" | "work" | "done" | "names" | "again";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Carries a number across the screen, so it is seen to move. */
async function carry(from: Element | null, to: Element | null, value: number) {
  if (!from || !to || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const a = from.getBoundingClientRect();
  const b = to.getBoundingClientRect();
  const chip = document.createElement("span");
  chip.className = styles.chip;
  chip.textContent = String(value);
  chip.setAttribute("aria-hidden", "true");
  document.body.append(chip);
  const at = (box: DOMRect) =>
    `translate(${box.left + box.width / 2 - 24}px, ${box.top + box.height / 2 - 24}px)`;
  await chip.animate(
    [{ transform: at(a) }, { transform: `${at(b)} scale(1.15)`, offset: 0.85 }, { transform: at(b) }],
    { duration: 600, easing: "cubic-bezier(.4,0,.2,1)" },
  ).finished;
  chip.remove();
}

export function Opening({ onEarlier }: { onEarlier: () => void }) {
  const [stage, setStage] = useState<Stage>("ask");
  const [milk, setMilk] = useState(2);
  const [line, setLine] = useState(0);
  const [hand, setHand] = useState<number | null>(null);
  const [total, setTotal] = useState<number | null>(null);
  const [say, setSay] = useState("");
  const [busy, setBusy] = useState(false);
  const [named, setNamed] = useState(1);
  const boxes = useRef<Partial<Record<Target, HTMLButtonElement | null>>>({});
  const palm = useRef<HTMLDivElement>(null);
  const top = useRef<HTMLHeadingElement>(null);
  const bread = 3;

  // Each new screen starts at its heading, for eyes and for screen readers.
  useEffect(() => {
    if (stage !== "ask") top.current?.focus();
  }, [stage]);

  const reset = () => {
    setLine(0);
    setHand(null);
    setTotal(null);
    setSay("");
  };

  /** Carries out one line. The same four steps serve the visitor and the machine. */
  async function perform(at: number, held: number | null) {
    setBusy(true);
    let next = held;
    if (at === 0) {
      await carry(boxes.current.Bread!, palm.current, bread);
      next = bread;
      setSay(`You are holding ${bread}.`);
    } else if (at === 1) {
      await carry(boxes.current.Milk!, palm.current, milk);
      next = (held ?? 0) + milk;
      setSay(`${held} and ${milk} make ${next}.`);
    } else if (at === 2) {
      await carry(palm.current, boxes.current.Total!, held ?? 0);
      setTotal(held);
      setSay(`Total now says ${held}.`);
    } else {
      setSay("The list is finished.");
    }
    setHand(next);
    setLine(at + 1);
    setBusy(false);
    return next;
  }

  async function tap(target: Target) {
    if (busy || stage !== "work" || line >= LINES.length) return;
    if (target !== WANTED[line]) {
      setSay(`Not that one. Read the marked line: “${LINES[line]}”`);
      return;
    }
    await perform(line, hand);
    if (line === LINES.length - 1) {
      await wait(500);
      setStage("done");
    }
  }

  async function runByItself() {
    reset();
    let held: number | null = null;
    for (let at = 0; at < LINES.length; at++) {
      await wait(150);
      held = await perform(at, held);
    }
  }

  const tag = (part: Part) => {
    const index = NAMES.findIndex((n) => n.part === part);
    return stage === "names" && index < named ? (
      <span className={styles.tag} data-new={index === named - 1}>
        {NAMES[index].name}
      </span>
    ) : null;
  };

  const box = (name: "Bread" | "Milk" | "Total", value: number | null) => (
    <button
      ref={(node) => void (boxes.current[name] = node)}
      className={styles.box}
      disabled={stage !== "work" || busy}
      onClick={() => tap(name)}
    >
      <span>{name}</span>
      <b>{value ?? "?"}</b>
    </button>
  );

  return (
    <main className={styles.opening}>
      <header className={styles.top}>
        <ReturnLink />
        <span>Inside a CPU</span>
      </header>

      {stage === "ask" ? (
        <section className={styles.ask}>
          <h1>Bread is 3. Milk is 2. Your phone says 5.</h1>
          <p>Something inside it did that adding. It is called a CPU, and it is much simpler than you might think.</p>
          <button className={styles.primary} onClick={() => setStage("work")}>
            Do its job yourself
          </button>
        </section>
      ) : (
        <div className={styles.play}>
          <h1 ref={top} tabIndex={-1}>
            {stage === "work" && "Do exactly what the marked line says"}
            {stage === "done" && "You just did what a CPU does"}
            {stage === "names" && "Same desk, real names"}
            {stage === "again" && "Change a price. Keep the list."}
          </h1>

          <div className={styles.desk}>
            {tag("you")}
            <div className={styles.list}>
              {tag("list")}
              <ol>
                {LINES.map((text, i) => (
                  <li key={text} data-now={i === line} data-past={i < line} aria-current={i === line ? "step" : undefined}>
                    {text}
                  </li>
                ))}
              </ol>
              {tag("mark")}
            </div>

            <div className={styles.boxes}>
              {tag("boxes")}
              {box("Bread", bread)}
              {box("Milk", milk)}
              {box("Total", total)}
            </div>

            <div className={styles.handRow}>
              <div ref={palm} className={styles.hand}>
                {tag("hand")}
                <span>{stage === "again" ? "In its hand" : "In your hand"}</span>
                <b>{hand ?? "nothing"}</b>
              </div>
              {stage === "work" && (
                <button className={styles.stop} disabled={busy} onClick={() => tap("Stop")}>
                  Stop
                </button>
              )}
            </div>
          </div>

          <div className={styles.below}>
            {(stage === "work" || stage === "again") && (
              <p role="status" className={styles.say}>
                {say || (stage === "work" ? "Tap the box the line is talking about." : "The list stays exactly as it was.")}
              </p>
            )}

            {stage === "done" && (
              <>
                <p>You didn’t need to know it was a shopping bill. You followed one line, then the next. That is all a CPU ever does.</p>
                <button
                  className={styles.primary}
                  onClick={() => {
                    setNamed(1);
                    setStage("names");
                  }}
                >
                  What are these things called?
                </button>
              </>
            )}

            {stage === "names" && (
              <>
                <p role="status" className={styles.name}>
                  <span>{NAMES[named - 1].plain} is the</span>
                  <strong>{NAMES[named - 1].name}</strong>
                  {NAMES[named - 1].more}
                </p>
                <button
                  className={styles.primary}
                  onClick={() => {
                    if (named < NAMES.length) return setNamed(named + 1);
                    reset();
                    setStage("again");
                  }}
                >
                  {named < NAMES.length ? `Next name (${named} of ${NAMES.length})` : "Now watch it work"}
                </button>
              </>
            )}

            {stage === "again" && (
              <>
                <div className={styles.price} role="group" aria-label="Price of milk">
                  <span>Milk costs</span>
                  <button aria-label="Lower the price" disabled={busy || milk <= 1} onClick={() => { reset(); setMilk(milk - 1); }}>−</button>
                  <b>{milk}</b>
                  <button aria-label="Raise the price" disabled={busy || milk >= 9} onClick={() => { reset(); setMilk(milk + 1); }}>+</button>
                </div>
                <button className={styles.primary} disabled={busy} onClick={runByItself}>
                  {line === LINES.length && !busy ? "Run it again" : "Let the CPU run it"}
                </button>
                {line === LINES.length && !busy && (
                  <div className={styles.end}>
                    <p>
                      A real CPU does billions of small steps like these every second. And it has no idea what
                      bread is. Give it a different list and the same chip plays music or draws a map.
                    </p>
                    <p>
                      <strong>Still to come:</strong> where the list itself is kept. The surprise is that it sits in
                      the boxes too, written as numbers.
                    </p>
                    <button className={styles.link} onClick={onEarlier}>
                      Open the earlier version of this lesson
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
