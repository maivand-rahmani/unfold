import Link from "next/link";
import { lessons, lessonHref } from "@/content/catalog";
import { Sculpture } from "@/widgets/sculpture";
import { ExhibitCover } from "@/widgets/exhibit-cover";

export function Home() {
  const featured = ["database-indexing", "cpu", "sorting"].flatMap((slug) => {
    const index = lessons.findIndex((lesson) => lesson.slug === slug);
    return index === -1 ? [] : [{ lesson: lessons[index], index }];
  });
  return (
    <>
      <section className="entrance">
        <div className="entrance-copy">
          <p className="eyebrow">
            <span className="signal" /> The digital museum of computer science
          </p>
          <h1>
            Unfold the
            <br />
            <em>invisible.</em>
          </h1>
          <p className="entrance-description">
            Step inside the systems that shape our world. A collection of
            interactive exhibitions on how computation works.
          </p>
          <div className="actions">
            <Link className="button primary" href="/atlas">
              Explore the Atlas <span aria-hidden="true">↗</span>
            </Link>
            <Link className="text-link" href={lessonHref("database-indexing")}>
              Enter an exhibition <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <div className="entrance-art">
          <Sculpture interactive />
          <div className="art-caption">
            <span>
              <span className="signal" /> The Living Sculpture
            </span>
            <span>Computational forms</span>
          </div>
        </div>
      </section>
      <section className="exhibitions">
        <div className="section-lead">
          <div>
            <p className="eyebrow">Collection 01</p>
            <h2>On exhibition</h2>
          </div>
          <Link className="text-link" href="/library">
            View the collection <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div
          className={
            featured.length === 1 ? "featured featured-single" : "featured"
          }
        >
          {featured.map(({ lesson, index }) => (
            <Link
              className="exhibit"
              href={lessonHref(lesson.slug)}
              key={lesson.slug}
            >
              <ExhibitCover lesson={lesson} index={index} />
              <p className="eyebrow">{lesson.domain}</p>
              <h3>
                {lesson.title} <span aria-hidden="true">↗</span>
              </h3>
              <p>{lesson.summary}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="home-journey">
        <div>
          <p className="eyebrow">Curated journeys</p>
          <h2>Follow an idea.</h2>
          <p>Trace the connections between the exhibitions.</p>
        </div>
        <Link className="button" href="/journeys">
          Discover journeys ↗
        </Link>
      </section>
    </>
  );
}
