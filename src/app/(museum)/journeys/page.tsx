import Link from "next/link";
import type { CSSProperties } from "react";
import { journeys, lessons, lessonHref } from "@/content/catalog";

export default function Journeys() {
  return (
    <section className="discovery">
      <h1>Journeys</h1>
      <p className="intro">
        Follow a question through the collection. Begin anywhere.
      </p>
      {journeys.map((journey) => (
        <article
          id={journey.slug}
          className="journey"
          key={journey.slug}
          style={{ "--journey": journey.color } as CSSProperties}
        >
          <div>
            <h2>{journey.title}</h2>
            <p>{journey.question}</p>
          </div>
          <ol>
            {journey.lessons.map((slug) => (
              <li key={slug}>
                <Link href={lessonHref(slug)}>
                  {lessons.find((lesson) => lesson.slug === slug)?.title}{" "}
                  <span aria-hidden="true">↗</span>
                </Link>
              </li>
            ))}
          </ol>
        </article>
      ))}
    </section>
  );
}
