import Link from "next/link";
import { journeys, lessons, lessonHref } from "@/content/catalog";
import { ExhibitionWall } from "@/widgets/exhibition-wall";
import { LivingSculpture } from "@/widgets/living-sculpture";
import { AtlasPreview } from "./home-atlas";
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
      <section className={styles.journeys} aria-labelledby="journeys-title">
        <header>
          <h2 id="journeys-title">
            Follow a <em>question.</em>
          </h2>
          <p>A journey strings exhibitions into a route. Join anywhere.</p>
        </header>
        <ol>
          {journeys.map((journey) => (
            <li key={journey.slug}>
              <h3>
                <Link href={`/journeys#${journey.slug}`}>
                  {journey.question}
                </Link>
              </h3>
              <ul aria-label={journey.title}>
                {journey.lessons.map((slug) => (
                  <li key={slug}>
                    <Link href={lessonHref(slug)}>
                      {lessons.find((lesson) => lesson.slug === slug)!.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>
      <AtlasPreview />
      <section className={styles.onward}>
        <h2>
          Looking for something? <em>Open the archive.</em>
        </h2>
        <div>
          <Link className="button primary" href="/library">
            Open the Library <span aria-hidden="true">↗</span>
          </Link>
          <Link className="button" href="/search">
            Search <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </>
  );
}
