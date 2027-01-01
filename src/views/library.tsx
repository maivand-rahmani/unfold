"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, type CSSProperties } from "react";
import { territories, territoryOf } from "@/content/atlas";
import { lessons, lessonHref } from "@/content/catalog";
import { covers, proportions } from "@/widgets/exhibition-wall/covers";
import styles from "./library.module.css";

const KEY = "unfold:library";

export function LibraryFromUrl() {
  const params = useSearchParams();
  const query = params.toString();

  // A lesson links back to /library, so the last filters are restored here.
  useEffect(() => {
    if (query) return;
    try {
      const saved = sessionStorage.getItem(KEY);
      if (saved) window.history.replaceState(null, "", `/library?${saved}`);
    } catch {
      // Storage can be blocked. The unfiltered Library still works.
    }
  }, []);

  return (
    <Library
      view={params.get("view") === "index" ? "Index" : "Gallery"}
      domain={params.get("domain") ?? ""}
    />
  );
}

export function Library({
  view,
  domain,
}: {
  view: "Gallery" | "Index";
  domain: string;
}) {
  const set = (nextView: string, nextDomain: string) => {
    const params = new URLSearchParams({ view: nextView.toLowerCase() });
    if (nextDomain) params.set("domain", nextDomain);
    try {
      sessionStorage.setItem(KEY, params.toString());
    } catch {
      // See above.
    }
    window.history.replaceState(null, "", `/library?${params}`);
  };
  // A lesson keeps its address whatever the filter, like a value in memory.
  const all = lessons.map((lesson, n) => ({
    ...lesson,
    address: `0x${n.toString(16).toUpperCase().padStart(2, "0")}`,
  }));
  // A filter is one subject, or a whole territory of the Atlas.
  const held = (lesson: { domain: string }) =>
    !domain || lesson.domain === domain || territoryOf(lesson.domain).name === domain;
  const entries = all.filter(held);

  return (
    <section className={styles.library}>
      <header className={styles.head}>
        <h1>Library</h1>
        <p>
          Collection 01, laid out like memory. {entries.length} of {lessons.length}{" "}
          addresses in use.
        </p>
      </header>
      <div className={styles.controls}>
        <div role="group" aria-label="Library view">
          {["Gallery", "Index"].map((option) => (
            <button
              key={option}
              aria-pressed={view === option}
              onClick={() => set(option, domain)}
            >
              {option}
            </button>
          ))}
        </div>
        <div>
          <label htmlFor="library-domain">Subject</label>
          <select
            id="library-domain"
            value={domain}
            onChange={(e) => set(view, e.target.value)}
          >
            <option value="">All subjects</option>
            {territories.map((t) => (
              <optgroup key={t.name} label={t.name}>
                <option value={t.name}>All of {t.name}</option>
                {t.subjects.map((subject) => (
                  <option key={subject}>{subject}</option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
      </div>
      {view === "Gallery" ? (
        <ul className={styles.memory}>
          {all.map((lesson) => {
            const Cover = covers[lesson.slug];
            const ratio = proportions[lesson.slug];
            return (
              <li key={lesson.slug} style={{ "--ratio": ratio } as CSSProperties}>
                {held(lesson) ? (
                  <Link href={lessonHref(lesson.slug)}>
                    <span className={styles.tag}>
                      <code>{lesson.address}</code> {lesson.domain}
                    </span>
                    <span className={styles.block}>
                      <Cover />
                    </span>
                    <strong>{lesson.title}</strong>
                  </Link>
                ) : (
                  // Filtering frees a block and leaves the others where they were.
                  <div aria-hidden="true">
                    <span className={styles.tag}>
                      <code>{lesson.address}</code>
                    </span>
                    <span className={`${styles.block} ${styles.free}`}>free</span>
                  </div>
                )}
              </li>
            );
          })}
          <li className={styles.rest} aria-hidden="true">
            <span className={`${styles.block} ${styles.free}`}>unallocated</span>
          </li>
        </ul>
      ) : (
        <ol className={styles.catalogue}>
          {entries.map((lesson) => (
            <li key={lesson.slug}>
              <Link href={lessonHref(lesson.slug)}>
                <code>{lesson.address}</code>
                <strong>{lesson.title}</strong>
                <span>
                  {lesson.domain}, {lesson.difficulty.toLowerCase()}
                </span>
                <span>{lesson.concepts.join(", ")}</span>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
