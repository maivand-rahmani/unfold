"use client";
import Link from "next/link";
import { useState } from "react";
import { lessons, journeys, lessonHref } from "@/content/catalog";
import { ExhibitCover } from "@/widgets/exhibit-cover";

const domains = [...new Set(lessons.map((lesson) => lesson.domain))];

function ExhibitList({ entries }: { entries: typeof lessons }) {
  return (
    <ul className="result-list">
      {entries.map((lesson) => (
        <li key={lesson.slug}>
          <Link href={lessonHref(lesson.slug)}>
            <span>
              <strong>{lesson.title}</strong>
              <small>{lesson.summary}</small>
            </span>
            <span aria-hidden="true">↗</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Library() {
  const [domain, setDomain] = useState("");
  const [view, setView] = useState("Gallery");
  const entries = lessons.filter(
    (lesson) => !domain || lesson.domain === domain,
  );
  return (
    <section className="discovery">
      <p className="eyebrow">Collection 01</p>
      <h1>Library</h1>
      <div className="filter-bar">
        <div className="segmented" aria-label="Library view">
          {["Gallery", "Index"].map((option) => (
            <button
              key={option}
              aria-pressed={view === option}
              onClick={() => setView(option)}
            >
              {option}
            </button>
          ))}
        </div>
        <div>
          <label htmlFor="library-domain">Domain </label>
          <select
            id="library-domain"
            value={domain}
            onChange={(event) => setDomain(event.target.value)}
          >
            <option value="">All domains</option>
            {domains.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
      </div>
      {view === "Index" ? (
        <ExhibitList entries={entries} />
      ) : (
        <div className="gallery">
          {entries.map((lesson) => (
            <Link
              className="exhibit"
              key={lesson.slug}
              href={lessonHref(lesson.slug)}
            >
              <ExhibitCover lesson={lesson} index={lessons.indexOf(lesson)} />
              <span className="eyebrow">{lesson.domain}</span>
              <h2>
                {lesson.title} <span aria-hidden="true">↗</span>
              </h2>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

export function Atlas() {
  const [territory, setTerritory] = useState(domains[0]);
  const entries = lessons.filter((lesson) => lesson.domain === territory);
  const [concept, setConcept] = useState("");
  const visible = concept
    ? entries.filter((lesson) => lesson.concepts.includes(concept))
    : entries;
  return (
    <section className="discovery">
      <h1>Atlas</h1>
      <p className="intro">
        Explore the territories of computation, from physical machines to
        learning systems.
      </p>
      <div className="atlas-layout">
        <div className="territories" aria-label="Territories">
          {domains.map((domain, index) => (
            <button
              key={domain}
              aria-pressed={territory === domain}
              onClick={() => {
                setTerritory(domain);
                setConcept("");
              }}
            >
              <i
                aria-hidden="true"
                className={`territory-symbol symbol-${index % 4}`}
              />
              {domain}
            </button>
          ))}
        </div>
        <section className="territory-detail">
          <h2>{territory}</h2>
          <div className="concepts" aria-label="Concepts">
            {[...new Set(entries.flatMap((lesson) => lesson.concepts))].map(
              (item) => (
                <button
                  className="chip"
                  key={item}
                  aria-pressed={concept === item}
                  onClick={() => setConcept(concept === item ? "" : item)}
                >
                  {item}
                </button>
              ),
            )}
          </div>
          <ExhibitList entries={visible} />
        </section>
      </div>
    </section>
  );
}

export function Search({ initialQuery = "" }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const normalized = query.trim().toLowerCase();
  const matches = normalized
    ? lessons.filter((lesson) =>
        normalized
          .split(/\s+/)
          .every((word) =>
            [lesson.title, lesson.summary, lesson.domain, ...lesson.concepts]
              .join(" ")
              .toLowerCase()
              .includes(word),
          ),
      )
    : [];
  const related = normalized
    ? journeys.filter((journey) =>
        normalized
          .split(/\s+/)
          .every((word) =>
            `${journey.title} ${journey.question}`.toLowerCase().includes(word),
          ),
      )
    : [];
  const count = matches.length + related.length;
  return (
    <section className="discovery search-page">
      <h1>Search</h1>
      <label htmlFor="museum-search" className="eyebrow">
        Search exhibitions, concepts, and journeys
      </label>
      <input
        id="museum-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Try “B+ trees”"
      />
      <p role="status">
        {normalized ? `${count} ${count === 1 ? "result" : "results"}` : ""}
      </p>
      {matches.length > 0 && <ExhibitList entries={matches} />}
      {related.map((journey) => (
        <p key={journey.slug}>
          <Link href={`/journeys#${journey.slug}`}>{journey.title} ↗</Link>
        </p>
      ))}
    </section>
  );
}
