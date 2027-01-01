import Link from "next/link";
import {
  WORLD,
  isles,
  links,
  places,
  territories,
  territoryOf,
} from "@/content/atlas";
import { lessons } from "@/content/catalog";
import { coast, road } from "./atlas/geometry";
import styles from "./home.module.css";

const land = (name: string) =>
  territories.find((territory) => territory.name === name)!;

/** The Atlas at a glance: the same coasts, places and roads as the real map. */
export function AtlasPreview() {
  return (
    <section className={styles.atlas} aria-labelledby="atlas-title">
      <header>
        <h2 id="atlas-title">
          See how it all <em>connects.</em>
        </h2>
        <p>
          The Atlas maps the exhibitions as places, with a reason for every road
          between them.
        </p>
      </header>
      {/* The map repeats the button and links below, so it is a mouse shortcut. */}
      <Link href="/atlas" tabIndex={-1} aria-hidden="true">
        <svg
          className={styles.map}
          viewBox={`0 0 ${WORLD.width} ${WORLD.height}`}
        >
          {isles.map((isle) => (
            <path
              key={isle.seed}
              d={coast(isle)}
              fill={land(isle.in).tint}
              stroke={land(isle.in).ink}
              strokeWidth="5"
            />
          ))}
          {links.map((link) => {
            const way = road(link.from, link.to);
            return (
              <path
                key={`${link.from}-${link.to}`}
                d={way.d}
                fill="none"
                stroke="#2b251f"
                strokeWidth="6"
                strokeDasharray={way.sea ? "4 18" : undefined}
                strokeOpacity="0.5"
              />
            );
          })}
          {Object.entries(places).map(([slug, place]) => (
            <circle
              key={slug}
              cx={place.x}
              cy={place.y}
              r="24"
              fill={
                territoryOf(
                  lessons.find((lesson) => lesson.slug === slug)!.domain,
                ).ink
              }
              stroke="#efeae0"
              strokeWidth="8"
            />
          ))}
        </svg>
      </Link>
      <ul className={styles.lands}>
        {territories.map((territory) => (
          <li key={territory.name}>
            <Link href={`/atlas?land=${encodeURIComponent(territory.name)}`}>
              <i style={{ background: territory.ink }} />
              {territory.name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
