"use client";
import { useEffect, useRef } from "react";

/** Calls `step` with the seconds passed, once a frame, while `running`. */
export function useFrameLoop(running: boolean, step: (seconds: number) => void) {
  const latest = useRef(step);
  useEffect(() => {
    latest.current = step;
  });
  useEffect(() => {
    if (!running) return;
    let previous = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      // A background tab can stall for seconds. Never jump that far.
      latest.current(Math.min((now - previous) / 1000, 0.1));
      previous = now;
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [running]);
}
