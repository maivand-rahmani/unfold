"use client";
import { useEffect, useRef, useState } from "react";
import { CacheRow, ByteCode, Chain, ClockTrace, CoreBars, PipelineTable } from "./insets";
import { Prologue } from "./prologue";
import { beats, chapters, type Question, type Start } from "./script";
import { Stage } from "./stage";
import { settle } from "./sim/logic";
import styles from "./lesson.module.css";

const seconds = (text: string) => Math.max(6, text.split(" ").length * 0.38);

/** Runs a value from where it was to where it goes, and fills adder columns. */
function useTravel(index: number) {
  const [progress, setProgress] = useState(1);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setProgress(1);
    const began = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      // The camera gets a head start, then the value moves.
      const t = Math.min(1, Math.max(0, (now - began - 250) / 1300));
      setProgress(t);
      if (t < 1) frame = requestAnimationFrame(tick);
    });
    setProgress(0);
    return () => cancelAnimationFrame(frame);
  }, [index]);
  return progress;
}

function Ask({ question }: { question: Question }) {
  const [chosen, setChosen] = useState<number>();
  return (
    <fieldset className={styles.ask}>
      <legend>{question.ask}</legend>
      {question.options.map((option, i) => (
        <button key={option} aria-pressed={chosen === i} onClick={() => setChosen(i)}>
          {option}
        </button>
      ))}
      <p aria-live="polite">
        {chosen === undefined ? "Make a guess before going on." : `${chosen === question.answer ? "Yes." : "Not quite."} ${question.why}`}
      </p>
    </fieldset>
  );
}

export function Watch({ index, setIndex, onExplore }: { index: number; setIndex: (n: number) => void; onExplore: (start: Start) => void }) {
  const beat = beats[index];
  const [playing, setPlaying] = useState(false);
  const [solved, setSolved] = useState(false);
  const progress = useTravel(index);
  const title = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const last = index === beats.length - 1;
  const held = !beat.view && !solved;

  useEffect(() => {
    if (!playing) return;
    // A question waits for the viewer.
    if (last || beat.question || held) return setPlaying(false);
    const timer = setTimeout(() => setIndex(index + 1), seconds(beat.text) * 1000);
    return () => clearTimeout(timer);
  }, [playing, index, last, beat, held, setIndex]);

  function go(n: number) {
    moved.current = true;
    setIndex(n);
  }
  useEffect(() => {
    if (moved.current) title.current?.focus({ preventScroll: true });
  }, [index]);

  const view = beat.view && {
    ...beat.view,
    progress,
    // Columns that this beat finishes do so one at a time.
    add: beat.view.add && beat.view.level === "alu" && beat.view.add.done && beat.view.add.read === undefined
      ? { ...beat.view.add, done: Math.round(beat.view.add.done * progress) }
      : beat.view.add,
  };

  return (
    <section className={styles.watch} aria-label="Watch">
      <div className={styles.frame}>{view ? <Stage view={view} /> : <Prologue onDone={() => setSolved(true)} />}</div>
      <div className={styles.caption}>
        <label className={styles.chapter}>
          <span>
            Chapter {beat.chapter + 1} of {chapters.length}
          </span>
          <select value={beat.chapter} onChange={(e) => go(beats.findIndex((b) => b.chapter === +e.target.value))}>
            {chapters.map((c, i) => (
              <option key={c.name} value={i}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <p className={styles.driving}>{chapters[beat.chapter].ask}</p>
        <h2 ref={title} tabIndex={-1}>
          {beat.title}
        </h2>
        <p>{beat.text}</p>
        {beat.inset === "byte" && <ByteCode byte={30} />}
        {beat.inset === "clock" && <ClockTrace a={5} b={3} at={beat.view?.add?.read === undefined ? settle(5, 3).settledAt : settle(5, 3).history.indexOf(beat.view.add.read)} />}
        {beat.inset === "cache" && <CacheRow addresses={[0, 1, 2, 3, 4, 5, 6, 7]} />}
        {beat.inset === "pipeline" && <PipelineTable jumps={[false, true, false, false]} overlapped />}
        {beat.inset === "cores" && <CoreBars inOrder={0.2} />}
        {beat.inset === "chain" && <Chain />}
        {beat.question && <Ask key={index} question={beat.question} />}
        <nav className={styles.controls} aria-label="Story">
          <button onClick={() => go(index - 1)} disabled={index === 0}>
            Back
          </button>
          <button className={styles.primary} onClick={() => go(index + 1)} disabled={last || held}>
            Next
          </button>
          <button aria-pressed={playing} onClick={() => setPlaying(!playing)} disabled={last || held || !!beat.question}>
            {playing ? "Pause" : "Play"}
          </button>
        </nav>
        {held ? (
          <button className={styles.quiet} onClick={() => go(1)}>
            Skip the warm-up
          </button>
        ) : (
          <button className={styles.quiet} onClick={() => onExplore(beat.start)}>
            Take this into the laboratory →
          </button>
        )}
        <progress max={beats.length - 1} value={index} aria-label="How far through the story" />
      </div>
    </section>
  );
}
