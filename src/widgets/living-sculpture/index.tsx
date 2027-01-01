"use client";

import { useEffect, useRef, useState } from "react";
import {
  DEPTH,
  DURATION,
  RECORDS,
  STAGES,
  candidatesLeft,
  choicesMade,
  recordNumber,
  stageAt,
} from "./model";
import { drawSculpture, slotAtPoint } from "./draw";
import type { SculptureScene } from "./scene";
import styles from "./sculpture.module.css";

const FIRST_TARGET = 87;

const captions = [
  `${RECORDS} records in no particular order. To find one, you check them one at a time.`,
  "Sorted by key, each one standing as tall as its key. Order makes a shortcut possible.",
  "An index hangs above: where each half begins, then each quarter, all the way down.",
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
  // How a tap or click becomes a record, for whichever drawing is showing.
  const pick = useRef<(x: number, y: number) => number | null>(() => null);
  const orbit = useRef(0);
  const drag = useRef<{ x: number; from: number; moved: boolean } | null>(null);
  // Unknown until mounted: only the browser can say whether it draws in 3D.
  const [space, setSpace] = useState<boolean | null>(null);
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
    setSpace(Boolean(document.createElement("canvas").getContext("webgl2")));
  }, []);

  useEffect(() => {
    if (space === null) return;
    const element = canvas.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let scene: SculptureScene | null = null;
    let resize: ResizeObserver | null = null;
    let gone = false;

    const apply = () => {
      if (still.matches) {
        playback.current.time = DURATION;
        setPlaying(false);
        redraw.current();
        sync();
      } else setPlaying(true);
    };

    const start = async () => {
      if (space) {
        const { createSculptureScene } = await import("./scene");
        if (gone) return;
        scene = createSculptureScene(element);
        redraw.current = () => {
          const { time, target } = playback.current;
          scene!.draw(time, target, orbit.current);
        };
        pick.current = (x, y) => scene!.pick(x * 2 - 1, 1 - y * 2);
      } else {
        const context = element.getContext("2d")!;
        redraw.current = () => {
          const { time, target } = playback.current;
          drawSculpture(context, element.width, time, target);
        };
        pick.current = (x, y) =>
          slotAtPoint((x - 0.5) * 1000, (y - 0.5) * 1000);
      }
      resize = new ResizeObserver(([entry]) => {
        const { width, height } = entry.contentRect;
        const ratio = Math.min(window.devicePixelRatio, 2);
        if (scene) scene.resize(width, height, ratio);
        else element.width = element.height = Math.round(width * ratio);
        redraw.current();
      });
      resize.observe(element);
      apply();
      still.addEventListener("change", apply);
    };
    start().catch(() => {
      // The scene could not be built here: fall back to the flat drawing.
      if (!gone) setSpace(false);
    });

    return () => {
      gone = true;
      redraw.current = () => {};
      resize?.disconnect();
      still.removeEventListener("change", apply);
      scene?.dispose();
    };
  }, [space]);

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

  function turn(by: number) {
    orbit.current += by;
    redraw.current();
  }

  const found = view.stage === 3 && view.made === DEPTH;

  return (
    <figure className={styles.sculpture}>
      <div className={styles.plate}>
        <canvas
          // A canvas keeps its first kind of context, so each drawing has its own.
          key={String(space)}
          ref={canvas}
          className={space ? styles.space : styles.canvas}
          role="group"
          tabIndex={0}
          aria-label={`${RECORDS} records${space ? " in three dimensions" : ""}. ${captions[view.stage]}${space ? " Arrow keys turn the view." : ""}`}
          onKeyDown={(event) => {
            if (!space) return;
            if (event.key === "ArrowLeft") turn(-0.2);
            else if (event.key === "ArrowRight") turn(0.2);
            else return;
            event.preventDefault();
          }}
          onPointerDown={(event) => {
            drag.current = {
              x: event.clientX,
              from: orbit.current,
              moved: false,
            };
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            const held = drag.current;
            if (!held || !space) return;
            const across = event.clientX - held.x;
            if (Math.abs(across) > 6) held.moved = true;
            if (held.moved) turn(held.from - across / 150 - orbit.current);
          }}
          onPointerCancel={() => (drag.current = null)}
          onPointerUp={(event) => {
            const moved = drag.current?.moved;
            drag.current = null;
            if (moved) return;
            const box = event.currentTarget.getBoundingClientRect();
            const slot = pick.current(
              (event.clientX - box.left) / box.width,
              (event.clientY - box.top) / box.height,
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
