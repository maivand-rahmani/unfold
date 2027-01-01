import Link from "next/link";
import { lessons, lessonHref } from "@/content/catalog";
import { covers } from "./covers";
import styles from "./wall.module.css";

/** The hang: which works share a room, in the order a visitor meets them. */
const rooms = [
  {
    id: "information",
    title: "The architecture of information",
    question: "How do we arrange things so we can find them again?",
    works: ["sorting", "recursion", "trees", "hash-tables"],
  },
  {
    id: "machine",
    title: "Inside the machine",
    question: "What happens between a line of code and a running program?",
    works: ["cpu", "memory", "programs", "operating-systems"],
  },
  {
    id: "distance",
    title: "Across the distance",
    question: "What changes when the work is spread over many places?",
    works: ["internet", "git", "distributed-systems"],
  },
  {
    id: "intelligence",
    title: "From computers to intelligence",
    question: "How did machines go from following instructions to learning?",
    works: ["history", "neural-networks", "transformer"],
  },
];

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
            Fifteen ideas, each with its own room to explain itself. Start
            anywhere.
          </p>
        </header>
        <Work slug="database-indexing" featured />
        {rooms.map((room) => (
          <section
            key={room.id}
            className={styles.room}
            aria-labelledby={`room-${room.id}`}
          >
            <header className={styles.roomSign}>
              <h3 id={`room-${room.id}`}>{room.title}</h3>
              <p>{room.question}</p>
            </header>
            <div className={`${styles.hang} ${styles[room.id]}`}>
              {room.works.map((slug) => (
                <Work key={slug} slug={slug} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
