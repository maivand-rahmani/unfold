/** Pan, zoom and travel across the map with mouse, touch and keyboard. */
import { useCallback, useEffect, useRef, useState } from "react";
import { WORLD } from "@/content/atlas";

export type Camera = { x: number; y: number; k: number };
const MAX = 2.4;
const clamp = (v: number, low: number, high: number) =>
  Math.min(high, Math.max(low, v));

export function useCamera(start: { x: number; y: number; k?: number } | null) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 1200, h: 760 });
  const [camera, setCamera] = useState<Camera>({ x: WORLD.width / 2, y: WORLD.height / 2, k: 0.45 });
  const live = useRef({ camera, size });
  live.current = { camera, size };
  const frame = useRef(0);
  const dragged = useRef(false);

  const fit = Math.min(size.w / WORLD.width, size.h / WORLD.height);

  const limit = useCallback(({ x, y, k }: Camera): Camera => {
    const { w, h } = live.current.size;
    const min = Math.min(w / WORLD.width, h / WORLD.height) * 0.9;
    return {
      k: clamp(k, min, MAX),
      x: clamp(x, 0, WORLD.width),
      y: clamp(y, 0, WORLD.height),
    };
  }, []);

  const set = useCallback(
    (next: Camera) => {
      cancelAnimationFrame(frame.current);
      setCamera(limit(next));
    },
    [limit],
  );

  const fly = useCallback(
    (target: Partial<Camera>) => {
      cancelAnimationFrame(frame.current);
      const from = live.current.camera;
      const to = limit({ ...from, ...target });
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setCamera(to);
        return;
      }
      const began = performance.now();
      const tick = (now: number) => {
        const t = clamp((now - began) / 800, 0, 1);
        const e = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
        setCamera({
          x: from.x + (to.x - from.x) * e,
          y: from.y + (to.y - from.y) * e,
          k: from.k * (to.k / from.k) ** e,
        });
        if (t < 1) frame.current = requestAnimationFrame(tick);
      };
      frame.current = requestAnimationFrame(tick);
    },
    [limit],
  );

  /** Zoom while keeping the map point under (px, py) where it is. */
  const zoomAt = useCallback(
    (factor: number, px?: number, py?: number) => {
      const { camera: c, size: s } = live.current;
      const ox = (px ?? s.w / 2) - s.w / 2;
      const oy = (py ?? s.h / 2) - s.h / 2;
      const k = limit({ ...c, k: c.k * factor }).k;
      set({ k, x: c.x + ox / c.k - ox / k, y: c.y + oy / c.k - oy / k });
    },
    [limit, set],
  );

  useEffect(() => {
    const element = ref.current!;
    let first = true;
    const observer = new ResizeObserver(() => {
      const { width: w, height: h } = element.getBoundingClientRect();
      live.current.size = { w, h };
      setSize({ w, h });
      if (!first) return;
      first = false;
      const whole = Math.min(w / WORLD.width, h / WORLD.height);
      // A phone starts closer than the whole world, which would be unreadable.
      const near = Math.max(whole, 0.34);
      setCamera(
        start
          ? limit({ k: start.k ?? Math.max(near, 0.8), x: start.x, y: start.y })
          : whole >= 0.34
            ? { x: WORLD.width / 2, y: 760, k: whole * 0.9 }
            : { x: 1300, y: 760, k: near },
      );
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, []);

  useEffect(() => {
    const element = ref.current!;
    const pointers = new Map<number, { x: number; y: number }>();
    let travelled = 0;
    const local = (e: PointerEvent | WheelEvent) => {
      const box = element.getBoundingClientRect();
      return { x: e.clientX - box.left, y: e.clientY - box.top };
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const p = local(e);
      zoomAt(Math.exp(-e.deltaY * 0.0015), p.x, p.y);
    };
    const onDown = (e: PointerEvent) => {
      if ((e.target as Element).closest("[data-ui]")) return;
      if (!pointers.size) {
        travelled = 0;
        dragged.current = false;
      }
      pointers.set(e.pointerId, local(e));
    };
    const onMove = (e: PointerEvent) => {
      const last = pointers.get(e.pointerId);
      if (!last) return;
      const now = local(e);
      const before = [...pointers.values()];
      pointers.set(e.pointerId, now);
      const after = [...pointers.values()];
      travelled += Math.hypot(now.x - last.x, now.y - last.y);
      // Capturing only once it is a drag leaves plain clicks with their target.
      if (travelled < 6 && pointers.size === 1) return;
      dragged.current = true;
      element.setPointerCapture(e.pointerId);
      const centre = (list: typeof after) => ({
        x: list.reduce((a, p) => a + p.x, 0) / list.length,
        y: list.reduce((a, p) => a + p.y, 0) / list.length,
      });
      const spread = (list: typeof after) =>
        list.length < 2 ? 1 : Math.hypot(list[0].x - list[1].x, list[0].y - list[1].y);
      const a = centre(before);
      const b = centre(after);
      const c = live.current.camera;
      const moved = { ...c, x: c.x - (b.x - a.x) / c.k, y: c.y - (b.y - a.y) / c.k };
      live.current.camera = limit(moved);
      set(moved);
      if (after.length > 1) zoomAt(spread(after) / spread(before), b.x, b.y);
    };
    const onUp = (e: PointerEvent) => void pointers.delete(e.pointerId);
    element.addEventListener("wheel", onWheel, { passive: false });
    element.addEventListener("pointerdown", onDown);
    element.addEventListener("pointermove", onMove);
    element.addEventListener("pointerup", onUp);
    element.addEventListener("pointercancel", onUp);
    return () => {
      element.removeEventListener("wheel", onWheel);
      element.removeEventListener("pointerdown", onDown);
      element.removeEventListener("pointermove", onMove);
      element.removeEventListener("pointerup", onUp);
      element.removeEventListener("pointercancel", onUp);
    };
  }, [limit, set, zoomAt]);

  return { ref, size, camera, fit, set, fly, zoomAt, dragged };
}
