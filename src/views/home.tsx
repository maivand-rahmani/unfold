import Link from "next/link";
import { lessonHref } from "@/content/catalog";
import { ExhibitionWall } from "@/widgets/exhibition-wall";
import { LivingSculpture } from "@/widgets/living-sculpture";
import styles from "./home.module.css";

export function Home() {
  return (
    <>
      <section className={styles.entrance}>
        <div className={styles.words}>
          <p className={styles.kicker}>A museum of computer science</p>
          <h1>
            Unfold the <em>invisible.</em>
          </h1>
          <p className={styles.lede}>
            Walk inside the ideas running under every screen, and watch how they
            work.
          </p>
        </div>
        <div className={styles.art}>
          <LivingSculpture />
        </div>
        <div className={styles.doors}>
          <Link className="button primary" href="/atlas">
            Explore the Atlas <span aria-hidden="true">↗</span>
          </Link>
          <Link className={styles.feature} href={lessonHref("database-indexing")}>
            <span>Featured exhibition</span>
            Database Indexing →
          </Link>
        </div>
      </section>
      <ExhibitionWall />
      <section className={styles.onward}>
        <h2>
          Not sure where to begin? <em>Follow a question.</em>
        </h2>
        <div>
          <Link className="button primary" href="/journeys">
            Discover journeys <span aria-hidden="true">↗</span>
          </Link>
          <Link className="button" href="/library">
            Open the Library <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </>
  );
}
