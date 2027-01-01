"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { lessonHref } from "@/content/catalog";
import { ideas, search } from "@/features/search";
import styles from "./search.module.css";

export function SearchFromUrl() {
  const q = useSearchParams().get("q") ?? "";
  return <Search key={q} initialQuery={q} />;
}

export function Search({ initialQuery }: { initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery);
  const results = search(query);
  const total =
    results.ideas.length +
    results.connections.length +
    results.exhibitions.length +
    results.journeys.length;
  const letters = [...new Set(ideas.map((idea) => idea.name[0].toUpperCase()))];

  return (
    <section className={styles.search}>
      <h1>Search</h1>
      <input
        type="search"
        aria-label="Search ideas, exhibitions and journeys"
        placeholder="Try “memory”"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <p role="status" className={styles.count}>
        {query.trim()
          ? total
            ? `${total} ${total === 1 ? "result" : "results"}`
            : "Nothing by that name yet. Try a broader word, or browse the index below."
          : ""}
      </p>
      {total > 0 && (
        <div className={styles.results}>
          {results.ideas.length > 0 && (
            <section>
              <h2>Ideas</h2>
              {results.ideas.map(({ name, lesson }) => (
                <div key={`${name}-${lesson.slug}`} className={styles.idea}>
                  <Link href={lessonHref(lesson.slug)}>
                    <strong>{name}</strong>
                    <span>in {lesson.title}</span>
                  </Link>
                  <Link
                    href={`/atlas?at=${lesson.slug}&idea=${encodeURIComponent(name)}`}
                    aria-label={`${name} on the map`}
                  >
                    On the map
                  </Link>
                </div>
              ))}
            </section>
          )}
          {results.connections.length > 0 && (
            <section>
              <h2>Shared ideas</h2>
              {results.connections.map((idea) => (
                <Link key={idea.name} href={`/atlas?idea=${encodeURIComponent(idea.name)}`}>
                  <strong>{idea.name}</strong>
                  <span>{idea.about}</span>
                </Link>
              ))}
            </section>
          )}
          {results.exhibitions.length > 0 && (
            <section>
              <h2>Exhibitions</h2>
              {results.exhibitions.map((lesson) => (
                <Link key={lesson.slug} href={lessonHref(lesson.slug)}>
                  <strong>{lesson.title}</strong>
                  <span>{lesson.summary}</span>
                </Link>
              ))}
            </section>
          )}
          {results.journeys.length > 0 && (
            <section>
              <h2>Journeys</h2>
              {results.journeys.map((journey) => (
                <Link key={journey.slug} href={`/journeys#${journey.slug}`}>
                  <strong>{journey.title}</strong>
                  <span>{journey.question}</span>
                </Link>
              ))}
            </section>
          )}
        </div>
      )}
      {total === 0 && (
        <nav aria-label="Index of ideas" className={styles.index}>
          {letters.map((letter) => (
            <section key={letter}>
              <h2>{letter}</h2>
              {ideas
                .filter((idea) => idea.name[0].toUpperCase() === letter)
                .map(({ name, lesson }) => (
                  <Link key={`${name}-${lesson.slug}`} href={lessonHref(lesson.slug)}>
                    {name}
                  </Link>
                ))}
            </section>
          ))}
        </nav>
      )}
    </section>
  );
}
