"use client";
import { useEffect, useRef } from "react";
import type { Page } from "./model";
import styles from "./lesson.module.css";

export function IndexDiagram({
  levels,
  path,
  query,
}: {
  levels: Page[][];
  path: string[];
  query: number;
}) {
  const panel = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = panel.current;
    const surface = canvas.current;
    const context = surface?.getContext("2d");
    if (!container || !surface || !context) return;

    function draw() {
      if (!container || !surface || !context) return;
      const bounds = surface.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const scale = Math.min(window.devicePixelRatio, 2);
      surface.width = Math.round(bounds.width * scale);
      surface.height = Math.round(bounds.height * scale);
      context.scale(scale, scale);

      const positions = new Map(
        Array.from(
          container.querySelectorAll<HTMLElement>("[data-page]"),
          (node) => [node.dataset.page, node.getBoundingClientRect()],
        ),
      );
      for (const page of levels.flat()) {
        const parent = positions.get(page.id);
        if (!parent) continue;
        for (const child of page.children) {
          const box = positions.get(child.id);
          if (!box) continue;
          const startX = parent.x + parent.width / 2 - bounds.x;
          const startY = parent.bottom - bounds.y;
          const endX = box.x + box.width / 2 - bounds.x;
          const endY = box.y - bounds.y;
          const midpoint = (startY + endY) / 2;
          const selected = path.includes(page.id) && path.includes(child.id);
          context.beginPath();
          context.moveTo(startX, startY);
          context.bezierCurveTo(startX, midpoint, endX, midpoint, endX, endY);
          context.strokeStyle = selected ? "#b9e8a7" : "#6f8e796e";
          context.lineWidth = selected ? 2 : 1;
          context.stroke();
        }
      }
    }

    const observer = new ResizeObserver(draw);
    observer.observe(container);
    draw();
    return () => observer.disconnect();
  }, [levels, path]);

  return (
    <section ref={panel} aria-label="Index pages" className={styles.index}>
      <p className={styles.label}>B+ tree · key {query}</p>
      <canvas className={styles.branches} ref={canvas} aria-hidden="true" />
      {levels.map((level, depth) => (
        <div className={styles.level} key={depth}>
          {level.map((page) => (
            <div
              key={page.id}
              data-page={page.id}
              className={path.includes(page.id) ? styles.visited : styles.page}
            >
              <span>{page.id}</span>
              <b>{page.keys.join(" · ") || "—"}</b>
            </div>
          ))}
        </div>
      ))}
    </section>
  );
}
