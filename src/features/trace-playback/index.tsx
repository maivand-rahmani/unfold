"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import type { LessonMetadata } from "@/entities/lesson";
import type { Exhibition, Frame } from "@/shared/lib/trace";
import { fill, messagesFor } from "@/shared/config/messages";
import { ModeTabs, type Mode } from "@/shared/ui/mode-tabs";
import { ReturnLink } from "@/shared/ui/return-link";
import styles from "./trace-playback.module.css";

const t = messagesFor();

function Scene({ frame, visual }: { frame: Frame; visual: string }) {
  return (
    <div
      className={`${styles.scene} ${styles[visual]}`}
      aria-label={frame.title}
    >
      {frame.cells.map((cell, index) => (
        <div
          data-active={frame.active?.includes(index)}
          className={styles.cell}
          key={index}
          style={
            visual === "bars"
              ? ({
                  "--magnitude": Math.max(0, Number(cell.value)),
                } as CSSProperties)
              : undefined
          }
        >
          <small>{cell.label}</small>
          <strong>{cell.value}</strong>
        </div>
      ))}
    </div>
  );
}

/** Watch and Explore for a lesson whose model emits frames. */
export function TracePlayer({
  lesson,
  exhibit,
  understand,
}: {
  lesson: LessonMetadata;
  exhibit: Exhibition;
  understand: ReactNode;
}) {
  const [mode, setMode] = useState<Mode>("watch");
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [inputs, setInputs] = useState(
    exhibit.controls.map((control) => control.initial),
  );
  const frames = exhibit.frames(
    mode === "watch"
      ? exhibit.controls.map((control) => control.initial)
      : inputs,
  );
  const current = Math.min(step, frames.length - 1);
  const frame = frames[current];
  useEffect(() => {
    if (!playing) return;
    const timeout = setTimeout(() => {
      if (current === frames.length - 1) setPlaying(false);
      else setStep(current + 1);
    }, 3500);
    return () => clearTimeout(timeout);
  }, [playing, current, frames.length]);

  return (
    <main
      className={styles.exhibit}
      style={{ "--accent": lesson.color } as CSSProperties}
    >
      <header className={styles.header}>
        <ReturnLink />
        <span>{lesson.domain}</span>
      </header>
      <div className={styles.body}>
        <h1>{lesson.title}</h1>
        <p className={styles.summary}>{lesson.summary}</p>
        <ModeTabs
          className={styles.modes}
          mode={mode}
          onChange={(value) => {
            setMode(value);
            setPlaying(false);
            setStep(0);
          }}
        />
        {mode === "understand" ? (
          <article className={styles.article}>
            {understand}
          </article>
        ) : (
          <>
            {mode === "explore" && (
              <div className={styles.inputs}>
                {exhibit.controls.map((control, index) => (
                  <label key={control.label}>
                    {control.label}
                    <select
                      value={inputs[index]}
                      onChange={(event) => {
                        const value = Number(event.target.value);
                        setInputs(
                          inputs.map((input, i) =>
                            i === index ? value : input,
                          ),
                        );
                        setStep(0);
                      }}
                    >
                      {control.options.map(([value, name]) => (
                        <option value={value} key={value}>
                          {name}
                        </option>
                      ))}
                    </select>
                  </label>
                ))}
              </div>
            )}
            <div className={styles.stage}>
              <div
                className={styles.caption}
                aria-live={playing ? "off" : "polite"}
              >
                <h2>{frame.title}</h2>
                <p>{frame.detail}</p>
              </div>
              <Scene frame={frame} visual={exhibit.visual} />
            </div>
            <div className={styles.player}>
              {mode === "watch" && (
                <button
                  onClick={() => {
                    if (!playing && current === frames.length - 1) setStep(0);
                    setPlaying(!playing);
                  }}
                >
                  {playing
                    ? t.pause
                    : current === frames.length - 1
                      ? t.replay
                      : t.play}
                </button>
              )}
              <button
                disabled={current === 0}
                onClick={() => setStep(current - 1)}
              >
                {t.previous}
              </button>
              <label>
                <span>
                  {fill(t.step, { n: current + 1, total: frames.length })}
                </span>
                <input
                  aria-label="Step"
                  type="range"
                  min={0}
                  max={frames.length - 1}
                  value={current}
                  onChange={(event) => setStep(Number(event.target.value))}
                />
              </label>
              <button
                disabled={current === frames.length - 1}
                onClick={() => setStep(current + 1)}
              >
                {t.next}
              </button>
            </div>
          </>
        )}
        <aside className={styles.related}>
          <span>{t.inThisExhibition}</span>
          {lesson.concepts.map((concept) => (
            <Link
              key={concept}
              href={`/search?q=${encodeURIComponent(concept)}`}
            >
              {concept}
            </Link>
          ))}
        </aside>
      </div>
    </main>
  );
}
