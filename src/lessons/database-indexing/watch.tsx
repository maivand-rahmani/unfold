"use client";
import { useEffect, useMemo, useState } from "react";
import { DURATION, filmState, makeFilm, shotAt, startOf } from "./film";
import { useWrap } from "./use-wrap";
import { Stage } from "./stage";
import styles from "./lesson.module.css";

export function Watch() {
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(false);
  const wrap = useWrap();
  const { plan, shots } = useMemo(() => makeFilm(wrap), [wrap]);
  const n = shotAt(time);
  const shot = shots[n];
  const running = playing && time < DURATION;

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!running) return;
    let frame = 0;
    let previous = performance.now();
    const tick = (now: number) => {
      const delta = Math.min((now - previous) / 1000, 0.1);
      previous = now;
      setTime((value) => Math.min(DURATION, value + delta));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running]);

  // Seeking while paused shows the finished composition of a shot.
  const settled = startOf(n) + shot.seconds - 0.01;
  const state = filmState(shots, running && !reduced ? time : settled);
  const seek = (next: number) => {
    setPlaying(false);
    setTime(startOf(next));
  };

  return (
    <div>
      <div className={styles.screen}>
        <Stage plan={plan} state={state} label={shot.caption} />
      </div>
      <div className={styles.caption}>
        <p className={styles.label}>
          {n + 1} / {shots.length}
        </p>
        <h2>{shot.title}</h2>
        <p role="status">{shot.caption}</p>
      </div>
      <div className={styles.player}>
        <button
          onClick={() => {
            if (!running && time >= DURATION) setTime(0);
            setPlaying(!running);
          }}
        >
          {running ? "Pause" : time >= DURATION ? "Replay" : "Play"}
        </button>
        <button disabled={n === 0} onClick={() => seek(n - 1)}>
          Back
        </button>
        <button disabled={n === shots.length - 1} onClick={() => seek(n + 1)}>
          Forward
        </button>
        <div className={styles.chapters}>
          {shots.map((item, i) => (
            <button
              key={item.title}
              aria-label={item.title}
              title={item.title}
              aria-current={i === n ? "step" : undefined}
              onClick={() => seek(i)}
            >
              <i
                style={{
                  width: `${Math.min(1, Math.max(0, (time - startOf(i)) / item.seconds)) * 100}%`,
                }}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
