"use client";

import { useEffect, useRef, useState } from "react";
import {
  DEPTH,
  DURATION,
  RECORDS,
  STAGES,
  candidatesLeft,
  choicesMade,
  drawSculpture,
  recordNumber,
  slotAtPoint,
  stageAt,
} from "./draw";
import styles from "./sculpture.module.css";

const FIRST_TARGET = 87;

const captions = [
  `${RECORDS} records in no particular order. To find one, you check them one at a time.`,
  "Sorted by key, smallest to largest. Order is what makes a shortcut possible.",
  "An index notes where each half begins, then each quarter, all the way down.",
  `Each choice sets half of what is left aside. ${DEPTH} choices reach any one of ${RECORDS} records.`,
];

export function LivingSculpture() {
  const canvas = useRef<HTMLCanvasElement>(null);
  // Playback lives in a ref: the canvas redraws every frame, React does not.
  const playback = useRef<{ time: number; until: number; target: number }>({
    time: 0,
    until: DURATION,
    target: FIRST_TARGET,
  });
  const redraw = useRef<() => void>(() => {});
  const [playing, setPlaying] = useState(false);
  const [view, setView] = useState({
    stage: 0,
    left: RECORDS,
    made: 0,
    target: FIRST_TARGET,
  });

  function sync() {
    const { time, target } = playback.current;
    const next = {
      stage: stageAt(time),
      left: candidatesLeft(time),
      made: choicesMade(time),
      target,
    };
    setView((previous) =>
      previous.stage === next.stage &&
      previous.left === next.left &&
      previous.target === next.target
        ? previous
        : next,
    );
  }

  useEffect(() => {
    const element = canvas.current!;
    const context = element.getContext("2d")!;
    redraw.current = () => {
      const { time, target } = playback.current;
      drawSculpture(context, element.width, time, target);
    };
    const resize = new ResizeObserver(([entry]) => {
      const ratio = Math.min(window.devicePixelRatio, 2);
      element.width = element.height = Math.round(
        entry.contentRect.width * ratio,
      );
      redraw.current();
    });
    resize.observe(element);

    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (still.matches) {
        playback.current.time = DURATION;
        setPlaying(false);
        redraw.current();
        sync();
      } else setPlaying(true);
    };
    apply();
    still.addEventListener("change", apply);
    return () => {
      resize.disconnect();
      still.removeEventListener("change", apply);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    let previous = performance.now();
    const tick = (now: number) => {
      const state = playback.current;
      state.time = Math.min(
        state.until,
        state.time + Math.min(now - previous, 50) / 1000,
      );
      previous = now;
      redraw.current();
      sync();
      if (state.time < state.until) frame = requestAnimationFrame(tick);
      else setPlaying(false);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  /** Play from `from` to `until`, or jump to the end when motion is reduced. */
  function run(from: number, until: number) {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    playback.current.until = until;
    playback.current.time = still ? until : from;
    redraw.current();
    sync();
    setPlaying(!still);
  }

  function find(target: number) {
    playback.current.target = target;
    run(STAGES[2].end, DURATION);
  }

  function toggle() {
    if (playing) return setPlaying(false);
    const { time, until } = playback.current;
    if (time < until) return setPlaying(true);
    run(0, DURATION);
  }

  const found = view.stage === 3 && view.made === DEPTH;

  return (
    <figure className={styles.sculpture}>
      <div className={styles.plate}>
        <canvas
          ref={canvas}
          className={styles.canvas}
          role="img"
          aria-label={`A circle of ${RECORDS} records. ${captions[view.stage]}`}
          onClick={(event) => {
            const box = event.currentTarget.getBoundingClientRect();
            const slot = slotAtPoint(
              ((event.clientX - box.left) / box.width - 0.5) * 1000,
              ((event.clientY - box.top) / box.height - 0.5) * 1000,
            );
            if (slot !== null) find(slot);
          }}
        />
      </div>
      <figcaption className={styles.label}>
        <ol className={styles.stages} aria-label="Stages of the sculpture">
          {STAGES.map((stage, index) => (
            <li key={stage.name}>
              <button
                type="button"
                aria-current={view.stage === index ? "step" : undefined}
                onClick={() =>
                  run(index === 0 ? 0 : STAGES[index - 1].end, stage.end)
                }
              >
                {stage.name}
              </button>
            </li>
          ))}
        </ol>
        <p className={styles.caption} aria-live="polite">
          {captions[view.stage]}
        </p>
        <div className={styles.controls}>
          <button type="button" onClick={toggle}>
            {playing ? "Pause" : "Replay"}
          </button>
          <button
            type="button"
            onClick={() => find((playback.current.target + 45) % RECORDS)}
          >
            Find another record
          </button>
          {view.stage === 3 ? (
            <p className={styles.readout} data-testid="readout">
              <strong>{found ? recordNumber(view.target) : view.left}</strong>
              <span>
                {found ? `record found in ${DEPTH} choices` : "still possible"}
              </span>
            </p>
          ) : null}
        </div>
      </figcaption>
    </figure>
  );
}
