import { useEffect, useState } from "react";

/** 0 to 1 over `seconds`, restarting whenever `key` changes. */
export function useTravel(key: number, seconds: number) {
  const [state, setState] = useState({ key, progress: 1 });

  useEffect(() => {
    if (key < 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setState({ key, progress: 1 });
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / (seconds * 700));
      setState({ key, progress });
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    setState({ key, progress: 0 });
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [key, seconds]);

  return state.key === key ? state.progress : 0;
}
