import Link from "next/link";
import { lessons, lessonHref } from "@/content/catalog";
import { covers } from "./covers";
import styles from "./wall.module.css";

/** A selection, in the order a visitor meets it. The Library holds the rest. */
const selection = ["cpu", "internet", "memory", "sorting", "transformer"];

function Work({ slug, featured }: { slug: string; featured?: boolean }) {
  const lesson = lessons.find((entry) => entry.slug === slug);
  if (!lesson) return null;
  const Cover = covers[slug];
  return (
    <Link
      className={`${styles.work} ${featured ? styles.featured : styles[slug]}`}
      href={lessonHref(slug)}
    >
      <span className={styles.frame}>
        <Cover />
      </span>
      <span className={styles.label}>
        {featured ? <span className={styles.flag}>Featured exhibition</span> : null}
        <span className={styles.title}>{lesson.title}</span>
        <span className={styles.about}>{lesson.wall}</span>
        {featured ? (
          <span className={styles.enter}>Enter the exhibition →</span>
        ) : null}
      </span>
    </Link>
  );
}

export function ExhibitionWall() {
  return (
    <section className={styles.wall} id="exhibitions" aria-labelledby="wall-title">
      <div className={styles.inner}>
        <header className={styles.lead}>
          <h2 id="wall-title">
            The Exhibition <em>Wall</em>
          </h2>
          <p>
            A few to begin with. Each one explains itself in its own way.
          </p>
        </header>
        <Work slug="database-indexing" featured />
        <div className={styles.hang}>
          {selection.map((slug) => (
            <Work key={slug} slug={slug} />
          ))}
        </div>
        <p className={styles.all}>
          <Link href="/library">
            All {lessons.length} exhibitions are in the Library{" "}
            <span aria-hidden="true">→</span>
          </Link>
        </p>
      </div>
    </section>
  );
}
