import Link from "next/link";
import { lessons, lessonHref } from "@/content/catalog";
import { covers } from "./covers";
import styles from "./wall.module.css";

/** A selection, in the order a visitor meets it. The Library holds the rest. */
const selection = ["cpu", "internet", "memory", "sorting", "transformer"];

/** What a visitor will see happen, written for the wall label. */
const labels: Record<string, string> = {
  "database-indexing":
    "A scan reads page after page. A B+ tree walks straight to the right one. Follow both, then pay the cost of keeping the tree up to date.",
  sorting: "Each row is one pass. Watch disorder settle.",
  recursion: "A function calls itself, waits, and unwinds.",
  trees: "Same five keys, two shapes, very different searches.",
  "hash-tables": "Jump straight to a bucket, until two keys collide.",
  cpu: "Fetch, decode, execute, one instruction at a time.",
  memory: "Every byte has an address. See who claims which.",
  programs: "Follow one line of source down to a stack machine.",
  "operating-systems": "Three processes take turns on one processor.",
  internet: "A request, wrapped in layers, crosses the world.",
  git: "Branch, diverge, and merge history back together.",
  "distributed-systems": "Take a replica offline and see what survives.",
  history: "Two centuries of switching, from punched cards to learning.",
  "neural-networks": "Turn a weight and watch the decision move.",
  transformer: "See which words attend to which, in real numbers.",
};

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
        <span className={styles.about}>{labels[slug]}</span>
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
