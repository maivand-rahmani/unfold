"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { lessonHref } from "@/content/catalog";
import { forms, type FormId } from "./model";
import type { SculptureScene } from "./scene";
import { Still } from "./still";
import styles from "./living-sculpture.module.css";

const HOLD_MS = 6500;

const labels: Record<
  FormId,
  { name: string; caption: string; lesson: string; title: string }
> = {
  memory: {
    name: "Memory",
    caption: "Every cell has an address, so the lit one is a single step away.",
    lesson: "memory",
    title: "How Memory Works",
  },
  tree: {
    name: "Tree",
    caption: "Five left-or-right choices lead from the root to the same piece.",
    lesson: "trees",
    title: "Trees",
  },
  network: {
    name: "Network",
    caption: "With no centre, a message travels to it hop by hop.",
    lesson: "internet",
    title: "How the Internet Works",
  },
};

export function LivingSculpture() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<SculptureScene | null>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [live, setLive] = useState(false);
  const latest = useRef({ active, still: false });
  const still = reduced || !playing;
  latest.current = { active, still };

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    let cancelled = false;
    // Three.js loads after the headline and entry links are already usable.
    import("./scene").then(({ createScene }) => {
      if (cancelled || !canvas.current) return;
      const { active, still } = latest.current;
      scene.current = createScene(canvas.current, active, still);
      setLive(scene.current !== null);
    });
    return () => {
      cancelled = true;
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  useEffect(() => scene.current?.show(active), [active]);
  useEffect(() => scene.current?.setStill(still), [still]);

  useEffect(() => {
    if (still) return;
    const timer = setTimeout(
      () => setActive((active + 1) % forms.length),
      HOLD_MS,
    );
    return () => clearTimeout(timer);
  }, [active, still]);

  const label = labels[forms[active].id];
  return (
    <figure className={styles.sculpture} aria-label="The Living Sculpture">
      <div className={styles.stage}>
        {!live && <Still form={forms[active]} />}
        <canvas ref={canvas} aria-hidden="true" data-live={live} />
      </div>
      <figcaption className={styles.plaque}>
        <div className={styles.controls}>
          <div role="group" aria-label="Sculpture forms">
            {forms.map((form, index) => (
              <button
                key={form.id}
                aria-pressed={active === index}
                onClick={() => {
                  setActive(index);
                  setPlaying(false);
                }}
              >
                {labels[form.id].name}
              </button>
            ))}
          </div>
          {!reduced && (
            <button className={styles.play} onClick={() => setPlaying(!playing)}>
              {playing ? "Pause" : "Play"}
            </button>
          )}
        </div>
        <p>{label.caption}</p>
        <Link href={lessonHref(label.lesson)}>
          Enter {label.title} <span aria-hidden="true">→</span>
        </Link>
      </figcaption>
    </figure>
  );
}
