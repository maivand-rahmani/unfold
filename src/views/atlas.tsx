"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { CSSProperties } from "react";
import { lessons, lessonHref } from "@/content/catalog";
import { links, places, territories } from "@/content/atlas";
import { covers, proportions } from "@/widgets/exhibition-wall/covers";
import styles from "./atlas.module.css";

const title = (slug: string) =>
  lessons.find((lesson) => lesson.slug === slug)!.title;

const position = (at: readonly [number, number], tall: readonly [number, number]) =>
  ({
    "--x": at[0],
    "--y": at[1],
    "--tx": tall[0],
    "--ty": tall[1],
  }) as CSSProperties;

/** The chosen place lives in the URL, so coming back returns to it. */
export function AtlasFromUrl() {
  const at = useSearchParams().get("at");
  return <Atlas at={at} />;
}

export function Atlas({ at }: { at: string | null }) {
  const chosen = at && places[at] ? at : "trees";
  const go = (slug: string) =>
    window.history.replaceState(null, "", `/atlas?at=${slug}`);
  const near = links.filter((l) => l.from === chosen || l.to === chosen);
  const neighbours = new Set(near.flatMap((l) => [l.from, l.to]));
  const lesson = lessons.find((entry) => entry.slug === chosen)!;
  const Cover = covers[chosen];

  return (
    <section className={styles.atlas}>
      <header className={styles.head}>
        <h1>Atlas</h1>
        <p>
          A chart of computer science. Choose a place to see what it connects to,
          and why.
        </p>
      </header>
      <div className={styles.layout}>
        <div className={styles.chart}>
          {(["wide", "tall"] as const).map((shape) => (
            <svg
              key={shape}
              className={styles[shape]}
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {links.map((link) => {
                const a = places[link.from][shape === "wide" ? "at" : "tall"];
                const b = places[link.to][shape === "wide" ? "at" : "tall"];
                const lit = link.from === chosen || link.to === chosen;
                return (
                  <line
                    key={`${link.from}-${link.to}`}
                    x1={a[0]}
                    y1={a[1]}
                    x2={b[0]}
                    y2={b[1]}
                    data-lit={lit}
                    vectorEffect="non-scaling-stroke"
                  />
                );
              })}
            </svg>
          ))}
          {territories.map((territory) => (
            <h2
              key={territory.name}
              style={{
                ...position(territory.label, territory.tall),
                color: territory.color,
              }}
            >
              {territory.name}
            </h2>
          ))}
          {Object.entries(places).map(([slug, place]) => (
            <button
              key={slug}
              style={{
                ...position(place.at, place.tall),
                "--c": territories.find((t) => t.name === place.in)!.color,
              } as CSSProperties}
              aria-pressed={slug === chosen}
              data-near={neighbours.has(slug)}
              onClick={() => go(slug)}
            >
              <i aria-hidden="true" />
              <span>{title(slug)}</span>
            </button>
          ))}
        </div>
        <aside className={styles.legend} aria-label="Chosen place">
          <div
            className={styles.cover}
            style={{ aspectRatio: proportions[chosen] }}
          >
            <Cover />
          </div>
          <h2>{lesson.title}</h2>
          <p>{lesson.summary}</p>
          <Link className="button primary" href={lessonHref(chosen)}>
            Enter the exhibition <span aria-hidden="true">→</span>
          </Link>
          <ul>
            {near.map((link) => {
              const other = link.from === chosen ? link.to : link.from;
              return (
                <li key={other}>
                  <button onClick={() => go(other)}>
                    {link.from === chosen ? "Leads to" : "Comes from"}{" "}
                    <strong>{title(other)}</strong>
                  </button>
                  <p>{link.why}</p>
                </li>
              );
            })}
          </ul>
          <p className={styles.ideas}>
            {lesson.concepts.map((concept) => (
              <Link key={concept} href={`/search?q=${encodeURIComponent(concept)}`}>
                {concept}
              </Link>
            ))}
          </p>
        </aside>
      </div>
    </section>
  );
}
