import Link from "next/link";
import type { ReactNode } from "react";
import { journeys, lessons, lessonHref } from "@/content/catalog";
import { covers, proportions } from "@/widgets/exhibition-wall/covers";
import styles from "./journeys.module.css";

const count = (n: number) => Array.from({ length: n }, (_, i) => i);

/** One drawing per question, each made from what the journey passes through. */
const art: Record<string, ReactNode> = {
  "inside-the-machine": (
    <>
      {count(6).map((i) => (
        <rect key={i} x={40 + i * 26} y={30 + i * 26} width={320 - i * 52} height={320 - i * 52} fill="none" stroke="#8fe0d2" strokeWidth={1 + i * 0.6} />
      ))}
      <rect x="184" y="174" width="32" height="32" fill="#ffd25a" />
    </>
  ),
  "architecture-of-information": (
    <>
      {[1, 2, 4, 8, 16].map((n, row) =>
        count(n).map((i) => (
          <rect key={`${row}-${i}`} x={20 + (360 / n) * i + 2} y={40 + row * 66} width={360 / n - 4} height="46" fill={i === Math.floor(n * 0.69) ? "#ffd25a" : "#f3d9ea"} opacity={i === Math.floor(n * 0.69) ? 1 : 0.35 + row * 0.08} />
        )),
      )}
    </>
  ),
  "computers-to-intelligence": (
    <>
      <circle cx="200" cy="190" r="150" fill="none" stroke="#ffb59f" strokeDasharray="3 9" strokeWidth="14" />
      {count(5).map((i) =>
        count(3).map((j) => (
          <path key={`${i}-${j}`} d={`M100 ${70 + i * 60}L300 ${130 + j * 60}`} stroke="#ffe9e2" strokeOpacity={0.15 + ((i + j) % 3) * 0.25} strokeWidth="2" />
        )),
      )}
      {count(5).map((i) => (
        <circle key={i} cx="100" cy={70 + i * 60} r="13" fill="#ffe9e2" />
      ))}
      {count(3).map((j) => (
        <circle key={j} cx="300" cy={130 + j * 60} r="17" fill="#ffd25a" />
      ))}
    </>
  ),
  "life-of-a-web-request": (
    <>
      <path d="M40 300C90 40 200 40 210 190S330 340 360 80" fill="none" stroke="#cfe0ff" strokeWidth="3" strokeDasharray="10 8" />
      {[[40, 300], [210, 190], [360, 80]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="24" fill="#cfe0ff" />
      ))}
      <rect x="92" y="78" width="46" height="32" fill="#ffd25a" />
      <path d="M92 78l23 18 23-18" fill="none" stroke="#1d3566" strokeWidth="3" />
    </>
  ),
};

export function Journeys() {
  return (
    <section className={styles.journeys}>
      <header className={styles.head}>
        <h1>Journeys</h1>
        <p>Four questions, each with a route through the museum. Join anywhere.</p>
        <nav aria-label="Questions">
          {journeys.map((journey) => (
            <a key={journey.slug} href={`#${journey.slug}`}>
              {journey.question}
            </a>
          ))}
        </nav>
      </header>
      {journeys.map((journey) => (
        <article key={journey.slug} id={journey.slug} className={styles.journey}>
          <div className={styles.cover}>
            <svg viewBox="0 0 400 380" aria-hidden="true">
              {art[journey.slug]}
            </svg>
            <h2>{journey.title}</h2>
            <p>{journey.question}</p>
          </div>
          <div className={styles.route}>
            <p>{journey.intro}</p>
            <ol>
              {journey.stops.map(([slug, why]) => {
                const Cover = covers[slug];
                return (
                  <li key={slug}>
                    <span>{why}</span>
                    <Link href={lessonHref(slug)}>
                      <span
                        className={styles.frame}
                        style={{ aspectRatio: proportions[slug] }}
                      >
                        <Cover />
                      </span>
                      {lessons.find((lesson) => lesson.slug === slug)!.title}{" "}
                      <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </div>
        </article>
      ))}
    </section>
  );
}
