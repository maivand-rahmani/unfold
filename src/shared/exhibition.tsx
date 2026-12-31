"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import type { LessonMetadata } from "@/entities/lesson";
import type { Exhibition, Frame } from "./exhibition-model";
import styles from "./exhibition.module.css";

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

export function ExhibitionView({
  lesson,
  exhibit,
}: {
  lesson: LessonMetadata;
  exhibit: Exhibition;
}) {
  const [mode, setMode] = useState("Watch");
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [inputs, setInputs] = useState(
    exhibit.controls.map((control) => control.initial),
  );
  const frames = exhibit.frames(
    mode === "Watch"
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
        <Link href="/library">← Unfold Library</Link>
        <span>{lesson.domain}</span>
      </header>
      <div className={styles.body}>
        <h1>{lesson.title}</h1>
        <p className={styles.summary}>{lesson.summary}</p>
        <nav className={styles.modes} aria-label="Learning modes">
          {["Watch", "Explore", "Understand"].map((value) => (
            <button
              key={value}
              aria-pressed={mode === value}
              onClick={() => {
                setMode(value);
                setPlaying(false);
                setStep(0);
              }}
            >
              {value}
            </button>
          ))}
        </nav>
        {mode === "Understand" ? (
          <article className={styles.article}>
            {exhibit.notes.map(([heading, detail]) => (
              <section key={heading}>
                <h2>{heading}</h2>
                <p>{detail}</p>
              </section>
            ))}
            {exhibit.source && (
              <a href={exhibit.source[1]}>{exhibit.source[0]} ↗</a>
            )}
          </article>
        ) : (
          <>
            {mode === "Explore" && (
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
              {mode === "Watch" && (
                <button
                  onClick={() => {
                    if (!playing && current === frames.length - 1) setStep(0);
                    setPlaying(!playing);
                  }}
                >
                  {playing
                    ? "Pause"
                    : current === frames.length - 1
                      ? "Replay"
                      : "Play"}
                </button>
              )}
              <button
                disabled={current === 0}
                onClick={() => setStep(current - 1)}
              >
                Previous
              </button>
              <label>
                <span>
                  Step {current + 1} of {frames.length}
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
                Next
              </button>
            </div>
          </>
        )}
        <aside className={styles.related}>
          <span>In this exhibition</span>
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
