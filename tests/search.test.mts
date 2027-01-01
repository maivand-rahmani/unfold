import { test } from "node:test";
import assert from "node:assert/strict";
import { journeys, lessons } from "../src/content/catalog.ts";
import { ideas, links, places, territories } from "../src/content/atlas.ts";
import { search } from "../src/features/search/index.ts";

test("searching memory finds ideas that do not carry the word", () => {
  const names = search("memory").ideas.map((idea) => idea.name);
  for (const name of ["Stack and heap", "Addresses", "Call stack"])
    assert.ok(names.includes(name), name);
  assert.deepEqual(search("  ").ideas, []);
  assert.deepEqual(search("  ").journeys, []);
  assert.ok(
    search("trees").journeys.some((j) => j.slug === "architecture-of-information"),
  );
});

test("the atlas and journeys only point at lessons that exist", () => {
  const slugs = lessons.map((lesson) => lesson.slug).sort();
  assert.deepEqual(Object.keys(places).sort(), slugs);
  for (const link of links)
    for (const slug of [link.from, link.to]) assert.ok(slugs.includes(slug));
  for (const journey of journeys)
    for (const slug of journey.lessons) assert.ok(slugs.includes(slug));
});

test("every Library subject has one territory and every idea joins exhibitions", () => {
  for (const { domain } of lessons)
    assert.equal(
      territories.filter((t) => (t.subjects as readonly string[]).includes(domain)).length,
      1,
      domain,
    );
  const slugs = new Set(lessons.map((lesson) => lesson.slug));
  for (const idea of ideas) {
    const uses = Object.keys(idea.uses);
    assert.ok(uses.length > 1 && uses.every((slug) => slugs.has(slug)), idea.name);
  }
  for (const slug of slugs) assert.ok(ideas.some((idea) => slug in idea.uses), slug);
});
