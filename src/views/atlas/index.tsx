"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { CSSProperties, KeyboardEvent } from "react";
import { lessons, lessonHref } from "@/content/catalog";
import { WORLD, ideas, isles, links, places, territories, territoryOf } from "@/content/atlas";
import { covers, proportions } from "@/widgets/exhibition-wall/covers";
import { coast, road } from "./geometry";
import { glyphs } from "./glyphs";
import { useCamera } from "./use-camera";
import { Land, Sea } from "./world";
import styles from "./atlas.module.css";

const lessonOf = (slug: string) => lessons.find((l) => l.slug === slug)!;
const regionOf = (slug: string) => territoryOf(lessonOf(slug).domain);
const inkOf = (slug: string) => regionOf(slug).ink;
const slugsIn = (name: string) =>
  Object.keys(places).filter((slug) => regionOf(slug).name === name);
const sharedBy = (slug: string) => ideas.filter((i) => slug in i.uses);
/** The territory an idea belongs to, if all its exhibitions are in one. */
const homeOf = (idea: (typeof ideas)[number]) => {
  const names = new Set(Object.keys(idea.uses).map((slug) => regionOf(slug).name));
  return names.size === 1 ? [...names][0] : null;
};
const roads = links.map((link) => ({ ...link, ...road(link.from, link.to) }));
/** Where an exhibition's ideas sit around it, as angles in degrees. */
const VILLAGES = [200, 270, 340, 25];

/** The chosen place lives in the URL, so coming back returns to it. */
export function AtlasFromUrl() {
  const params = useSearchParams();
  return (
    <Atlas at={params.get("at")} idea={params.get("idea")} land={params.get("land")} />
  );
}

/** The box a territory's exhibitions and their ideas occupy. */
function boundsOf(name: string) {
  const inside = slugsIn(name).map((slug) => places[slug]);
  const xs = inside.map((p) => p.x);
  const ys = inside.map((p) => p.y);
  const w = Math.max(...xs) - Math.min(...xs) + 380;
  const h = Math.max(...ys) - Math.min(...ys) + 340;
  return { x: (Math.max(...xs) + Math.min(...xs)) / 2, y: (Math.max(...ys) + Math.min(...ys)) / 2, w, h };
}

export function Atlas({
  at,
  idea: askedIdea,
  land: askedLand,
}: {
  at: string | null;
  idea?: string | null;
  land?: string | null;
}) {
  // An idea that joins exhibitions is a level of its own, above any one of them.
  const joint = ideas.find((i) => i.name === askedIdea) ?? null;
  const chosen = !joint && at && places[at] ? at : null;
  const idea = chosen && askedIdea && lessonOf(chosen).concepts.includes(askedIdea) ? askedIdea : null;
  const domain = chosen
    ? regionOf(chosen).name
    : joint
      ? homeOf(joint)
      : (territories.find((t) => t.name === askedLand)?.name ?? null);
  const { ref, size, camera, fit, set, fly, zoomAt, dragged } = useCamera(
    chosen ? places[chosen] : joint,
  );
  const { x, y, k } = camera;
  const level = k < 0.3 ? "far" : k < 0.95 ? "mid" : "near";
  const narrow = size.w < 720;

  /** How far to shift the camera so the card does not cover its subject. */
  const beside = () => (narrow ? 0 : document.documentElement.dir === "rtl" ? -170 : 170);

  const remember = (params: Record<string, string> = {}) => {
    const query = new URLSearchParams(params).toString();
    window.history.replaceState(null, "", query ? `/atlas?${query}` : "/atlas");
  };

  const go = (slug: string, concept?: string) => {
    remember(concept ? { at: slug, idea: concept } : { at: slug });
    const zoom = Math.max(k, narrow ? 0.62 : concept ? 1.2 : 0.95);
    // Leave room for the card: to the right on a desk, below on a phone.
    fly({
      k: zoom,
      x: places[slug].x + beside() / zoom,
      y: places[slug].y + (narrow ? (size.h * 0.2) / zoom : 0),
    });
  };

  /** Frames an idea together with every exhibition it joins. */
  const goIdea = (name: string) => {
    remember({ idea: name });
    const target = ideas.find((i) => i.name === name)!;
    const points = [target, ...Object.keys(target.uses).map((slug) => places[slug])];
    const xs = points.map((p) => p.x);
    const ys = points.map((p) => p.y);
    const room = narrow ? { w: size.w, h: size.h * 0.5 } : { w: size.w - 360, h: size.h };
    const zoom = Math.max(
      fit * 0.9,
      Math.min(0.9, room.w / (Math.max(...xs) - Math.min(...xs) + 260), room.h / (Math.max(...ys) - Math.min(...ys) + 240)),
    );
    fly({
      k: zoom,
      x: (Math.max(...xs) + Math.min(...xs)) / 2 + beside() / zoom,
      y: (Math.max(...ys) + Math.min(...ys)) / 2 + (narrow ? (size.h * 0.2) / zoom : 0),
    });
  };

  const goLand = (name: string) => {
    remember({ land: name });
    const box = boundsOf(name);
    const room = narrow ? { w: size.w, h: size.h * 0.5 } : { w: size.w - 360, h: size.h };
    const zoom = Math.min(0.9, room.w / box.w, room.h / box.h);
    fly({
      k: zoom,
      x: box.x + beside() / zoom,
      y: box.y + (narrow ? (size.h * 0.2) / zoom : 0),
    });
  };

  const near = chosen ? links.filter((l) => l.from === chosen || l.to === chosen) : [];
  const neighbours = new Set(
    joint ? Object.keys(joint.uses) : near.flatMap((l) => [l.from, l.to]),
  );

  const keys = (event: KeyboardEvent) => {
    if ((event.target as Element).closest("select, aside, nav")) return;
    const step = 90 / k;
    const moves: Record<string, () => void> = {
      ArrowLeft: () => set({ x: x - step, y, k }),
      ArrowRight: () => set({ x: x + step, y, k }),
      ArrowUp: () => set({ x, y: y - step, k }),
      ArrowDown: () => set({ x, y: y + step, k }),
      "+": () => zoomAt(1.25),
      "=": () => zoomAt(1.25),
      "-": () => zoomAt(0.8),
      // Up one level: idea, then exhibition, then territory.
      Escape: () =>
        remember(
          idea ? { at: chosen! } : (chosen || joint) && domain ? { land: domain } : {},
        ),
    };
    if (!moves[event.key]) return;
    event.preventDefault();
    moves[event.key]();
  };

  const whole = { x: WORLD.width / 2, y: 760, k: fit * 0.9 };
  const world = () => {
    remember();
    fly(whole);
  };

  const lesson = chosen ? lessonOf(chosen) : null;
  const Cover = chosen ? covers[chosen] : null;

  return (
    <section
      ref={ref}
      className={styles.atlas}
      data-level={level}
      data-chosen={Boolean(chosen || joint)}
      onKeyDown={keys}
      aria-label="Atlas of computer science"
    >
      <h1 className={styles.title}>
        Atlas<small>of computer science</small>
      </h1>
      <svg
        className={styles.map}
        width={size.w}
        height={size.h}
        viewBox={`0 0 ${size.w} ${size.h}`}
        tabIndex={0}
        aria-label="Map. Drag or use arrow keys to travel, plus and minus to zoom."
        style={{ "--k": k } as CSSProperties}
      >
        <g transform={`translate(${size.w / 2 - x * k} ${size.h / 2 - y * k}) scale(${k})`}>
          <Sea />
          <Land />
          <g className={styles.roads}>
            {roads.map((r) => {
              const lit = r.from === chosen || r.to === chosen;
              return (
                <path key={`${r.from}-${r.to}`} d={r.d} data-sea={r.sea} data-lit={lit} data-dim={Boolean(chosen || joint) && !lit} />
              );
            })}
          </g>
          <g className={styles.spokes}>
            {ideas.flatMap((i) =>
              Object.keys(i.uses).map((slug) => (
                <path
                  key={`${i.name}-${slug}`}
                  d={`M${i.x} ${i.y}L${places[slug].x} ${places[slug].y}`}
                  data-lit={i === joint || slug === chosen}
                  data-dim={Boolean(chosen || joint) && i !== joint && slug !== chosen}
                />
              )),
            )}
          </g>
          {territories.map((t) => (
            <g
              key={t.name}
              className={styles.territory}
              role="button"
              tabIndex={level === "near" ? -1 : 0}
              aria-label={`Territory: ${t.name}`}
              onClick={() => !dragged.current && goLand(t.name)}
              onKeyDown={(e) => {
                if (e.key !== "Enter" && e.key !== " ") return;
                e.preventDefault();
                goLand(t.name);
              }}
            >
              <text x={t.label[0]} y={t.label[1]} fill={t.ink}>
                {t.name}
              </text>
            </g>
          ))}
          {Object.entries(places).map(([slug, place]) => {
            const { title, concepts } = lessonOf(slug);
            return (
              <g key={slug} transform={`translate(${place.x} ${place.y})`} style={{ color: inkOf(slug) }}>
                {concepts.filter((c) => !ideas.some((i) => i.name === c)).map((concept, i) => {
                  const angle = (VILLAGES[i] * Math.PI) / 180;
                  const vx = Math.cos(angle) * 125;
                  const vy = Math.sin(angle) * 105;
                  return (
                    <g
                      key={concept}
                      className={styles.village}
                      data-open={slug === chosen}
                      role="button"
                      tabIndex={level === "near" || slug === chosen ? 0 : -1}
                      aria-label={`Idea: ${concept}`}
                      aria-pressed={slug === chosen && concept === idea}
                      onClick={() => !dragged.current && go(slug, concept)}
                      onKeyDown={(e) => {
                        if (e.key !== "Enter" && e.key !== " ") return;
                        e.preventDefault();
                        go(slug, concept);
                      }}
                    >
                      <path d={`M0 0L${vx} ${vy}`} />
                      <circle cx={vx} cy={vy} r="7" />
                      <text x={vx} y={vy - 16}>
                        {concept}
                      </text>
                    </g>
                  );
                })}
                <g
                  className={styles.place}
                  role="button"
                  tabIndex={0}
                  aria-label={title}
                  aria-pressed={slug === chosen}
                  data-near={neighbours.has(slug)}
                  data-dim={Boolean(chosen || joint) && slug !== chosen && !neighbours.has(slug)}
                  onClick={() => !dragged.current && go(slug)}
                  onKeyDown={(e) => {
                    if (e.key !== "Enter" && e.key !== " ") return;
                    e.preventDefault();
                    go(slug);
                  }}
                >
                  <circle r="58" className={styles.plate} />
                  <g className={styles.glyph}>{glyphs[slug]}</g>
                  <text y="64" className={styles.name}>
                    {title}
                  </text>
                </g>
              </g>
            );
          })}
          {ideas.map((i) => (
            <g
              key={i.name}
              className={styles.joint}
              transform={`translate(${i.x} ${i.y})`}
              role="button"
              tabIndex={0}
              aria-label={`Shared idea: ${i.name}`}
              aria-pressed={i === joint}
              data-dim={Boolean(chosen || joint) && i !== joint && !(chosen && chosen in i.uses)}
              onClick={() => !dragged.current && goIdea(i.name)}
              onKeyDown={(e) => {
                if (e.key !== "Enter" && e.key !== " ") return;
                e.preventDefault();
                goIdea(i.name);
              }}
            >
              <path d="M0-17 17 0 0 17-17 0Z" />
              <text y="24">{i.name}</text>
            </g>
          ))}
        </g>
      </svg>

      <div className={styles.tools} data-ui>
        <label htmlFor="atlas-jump">Travel to</label>
        <select id="atlas-jump" value={chosen ?? ""} onChange={(e) => e.target.value && go(e.target.value)}>
          <option value="">Choose a place</option>
          {territories.map((t) => (
            <optgroup key={t.name} label={t.name}>
              {slugsIn(t.name).map((slug) => (
                  <option key={slug} value={slug}>
                    {lessonOf(slug).title}
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
        <button aria-label="Zoom in" onClick={() => zoomAt(1.4)}>+</button>
        <button aria-label="Zoom out" onClick={() => zoomAt(1 / 1.4)}>−</button>
        <button onClick={world}>Whole world</button>
      </div>

      <button
        hidden={k < fit * 1.25}
        className={styles.minimap}
        data-ui
        aria-label="Overview map. Click to travel."
        onClick={(e) => {
          const box = e.currentTarget.getBoundingClientRect();
          if (!e.detail) return world();
          fly({
            x: ((e.clientX - box.left) / box.width) * WORLD.width,
            y: ((e.clientY - box.top) / box.height) * WORLD.height,
          });
        }}
      >
        <svg viewBox={`0 0 ${WORLD.width} ${WORLD.height}`} preserveAspectRatio="none" aria-hidden="true">
          {isles.map((isle) => (
            <path key={isle.seed} d={coast(isle)} fill={territories.find((t) => t.name === isle.in)!.tint} />
          ))}
          <rect x={x - size.w / 2 / k} y={y - size.h / 2 / k} width={size.w / k} height={size.h / k} />
        </svg>
      </button>

      <nav className={styles.trail} data-ui aria-label="Where you are on the map">
        <button onClick={world} aria-current={!domain || undefined}>All computing</button>
        {domain && (
          <button onClick={() => goLand(domain)} aria-current={!chosen || undefined}>{domain}</button>
        )}
        {chosen && (
          <button onClick={() => go(chosen)} aria-current={!idea || undefined}>{lessonOf(chosen).title}</button>
        )}
        {(idea || joint) && <span aria-current="location">{idea ?? joint!.name}</span>}
      </nav>

      {joint ? (
        <aside className={styles.card} data-ui aria-label="Chosen place">
          <button className={styles.close} aria-label="Close" onClick={() => remember(domain ? { land: domain } : {})}>×</button>
          <p className={styles.region}>Shared idea</p>
          <h2>{joint.name}</h2>
          <p>{joint.about}</p>
          <h3>Where you meet it</h3>
          <ul>
            {Object.entries(joint.uses).map(([slug, how]) => (
              <li key={slug}>
                <button onClick={() => go(slug)}>
                  <strong>{lessonOf(slug).title}</strong>
                </button>
                <p>{how}</p>
              </li>
            ))}
          </ul>
        </aside>
      ) : lesson && Cover ? (
        <aside className={styles.card} data-ui aria-label="Chosen place">
          <button className={styles.close} aria-label="Close" onClick={() => remember({ land: domain! })}>×</button>
          <p className={styles.region} style={{ color: inkOf(chosen!) }}>
            {idea ? `A detail of ${lesson.title}` : `${regionOf(chosen!).name} · ${lesson.domain}`}
          </p>
          {idea && (
            <div className={styles.idea}>
              <h2>{idea}</h2>
              <p>
                You meet it in <strong>{lesson.title}</strong>, alongside{" "}
                {lesson.concepts.filter((c) => c !== idea).join(" and ")}.
              </p>
              <Link href={`/search?q=${encodeURIComponent(idea)}`}>Find it elsewhere in the museum</Link>
            </div>
          )}
          <div className={styles.cover} style={{ aspectRatio: proportions[chosen!] }}>
            <Cover />
          </div>
          <h2>{lesson.title}</h2>
          <p>{lesson.summary}</p>
          <Link className={styles.enter} href={lessonHref(chosen!)}>
            Enter the exhibition <span aria-hidden="true">→</span>
          </Link>
          {sharedBy(chosen!).length > 0 && (
            <section>
              <h3>Ideas it shares</h3>
              <div className={styles.chips}>
                {sharedBy(chosen!).map((i) => (
                  <button key={i.name} onClick={() => goIdea(i.name)}>
                    {i.name}
                  </button>
                ))}
              </div>
            </section>
          )}
          {(
            [
              ["It builds on", near.filter((l) => l.to === chosen)],
              ["It is used in", near.filter((l) => l.from === chosen)],
            ] as const
          ).map(([heading, group]) =>
            group.length ? (
              <section key={heading}>
                <h3>{heading}</h3>
                <ul>
                  {group.map((link) => {
                    const other = link.from === chosen ? link.to : link.from;
                    return (
                      <li key={other}>
                        <button onClick={() => go(other)}>
                          <strong>{lessonOf(other).title}</strong>
                        </button>
                        <p>{link.why}</p>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ) : null,
          )}
        </aside>
      ) : domain ? (
        <aside className={styles.card} data-ui aria-label="Chosen place">
          <button className={styles.close} aria-label="Close" onClick={() => remember()}>×</button>
          <p className={styles.region}>Territory</p>
          <h2>{domain}</h2>
          <p>{territories.find((t) => t.name === domain)!.about}</p>
          <h3>Ideas found here</h3>
          <div className={styles.chips}>
            {ideas
              .filter((i) => Object.keys(i.uses).some((slug) => regionOf(slug).name === domain))
              .map((i) => (
                <button key={i.name} onClick={() => goIdea(i.name)}>
                  {i.name}
                </button>
              ))}
          </div>
          {territories
            .find((t) => t.name === domain)!
            .subjects.map((subject) => (
              <section key={subject}>
                <h3>
                  <Link href={`/library?domain=${encodeURIComponent(subject)}`}>{subject}</Link>
                </h3>
                <ul>
                  {slugsIn(domain)
                    .filter((slug) => lessonOf(slug).domain === subject)
                    .map((slug) => (
                      <li key={slug}>
                        <button onClick={() => go(slug)}>
                          <strong>{lessonOf(slug).title}</strong>
                        </button>
                        <p>{lessonOf(slug).summary}</p>
                      </li>
                    ))}
                </ul>
              </section>
            ))}
        </aside>
      ) : (
        <p className={styles.hint}>
          Drag to travel. Pick a territory, then an idea, then an exhibition.
        </p>
      )}
    </section>
  );
}
